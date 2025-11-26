// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { sentryVitePlugin } from '@sentry/vite-plugin'
import react from '@vitejs/plugin-react'
import { dirname, resolve } from 'path'
import { visualizer } from 'rollup-plugin-visualizer'
import utwm from 'unplugin-tailwindcss-mangle/vite'
import { fileURLToPath, URL } from 'url'
import { defineConfig } from 'vite'

/* eslint-disable no-undef */

export const isProduction = process.env.NODE_ENV === 'production'
const __dirname = dirname(fileURLToPath(import.meta.url))

// Set entry point for index.html, from arguments passed
process.env.PUBLIC_ENTRY_POINT = process.argv[process.argv.length - 1]

const packageAlias = [
  { find: 'ai-gen-test', replacement: fileURLToPath(new URL(`packages/ai-gen-test/src/`, import.meta.url)) },
  { find: 'app', replacement: fileURLToPath(new URL(`packages/app/src/`, import.meta.url)) },
  { find: 'auth', replacement: fileURLToPath(new URL(`packages/auth/src/`, import.meta.url)) },
  { find: 'core', replacement: fileURLToPath(new URL(`fe-base/core/`, import.meta.url)) },
  { find: 'icons', replacement: fileURLToPath(new URL(`fe-base/icons/`, import.meta.url)) },
  { find: 'ui', replacement: fileURLToPath(new URL(`fe-base/ui/`, import.meta.url)) }
]

const port = parseInt(process.argv[process.argv.length - 2])

/** @type {import('vite').UserConfig} */
const config = {
  server: { port: port, strictPort: true, host: '0.0.0.0', allowedHosts: ['jepcloud.local'] },
  plugins: [react()],
  publicDir: 'web-root',
  envPrefix: ['VITE_', 'PUBLIC_'],
  resolve: {
    alias: [
      ...packageAlias,
      { find: '@assets/', replacement: fileURLToPath(new URL('assets/', import.meta.url)) },
      {
        find: 'external-lib/',
        replacement: fileURLToPath(
          new URL(isProduction ? 'packages/external-lib/build/' : 'packages/external-lib/src/', import.meta.url)
        )
      }
    ]
  }
}

if (!isProduction) {
  config.resolve.alias = [
    ...config.resolve.alias,
    // Make it easy to test shadcn UI during development
    { find: '@/', replacement: fileURLToPath(new URL('shadcn/src/', import.meta.url)) }
  ]
}

if (isProduction) {
  const plugins = [
    utwm({ generator: { classPrefix: '' } }),
    visualizer({ template: 'treemap', open: true, filename: './node_modules/.tmp/stats.html' })
  ]

  const releaseVersion = process.env.PUBLIC_RELEASE_VERSION
  if (releaseVersion != null && releaseVersion?.trim() != '') {
    plugins.push(
      sentryVitePlugin({
        org: process.env.SENTRY_ORG,
        project: process.env.SENTRY_PROJECT,
        authToken: process.env.SENTRY_AUTH_TOKEN,
        telemetry: false,
        release: { inject: false, name: releaseVersion },
        sourcemaps: {
          filesToDeleteAfterUpload: ['dist/assets/*.js.map']
        }
      })
    )
  }

  config.plugins.push(...plugins)

  config.publicDir = false
  const pkgDir = resolve('./packages/')

  config.build = {
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Check if the import is from not from node_modules, i.e our source code
          if (!id.includes('node_modules')) {
            if (!id.startsWith(pkgDir)) return null

            const packageName = id.substring(pkgDir.length + 1, id.indexOf('/', pkgDir.length + 1))
            if (packageName == 'external-lib') return `v/${id.split('/').pop().replace('.js', '')}`
            return packageName
          }

          const module = id.includes('.pnpm')
            ? id.split('.pnpm/')[1].split('/')[0]
            : id.split('node_modules/')[1].split('/')[0]

          if (module.includes('@tanstack')) return 'v/fetch'
          if (module.includes('react-hook-form')) return 'v/form'
          if (module.includes('@floating-ui') || module.includes('tabbable')) return 'v/popover'
          if (module.includes('sentry')) return 'v/err-obs'
          if (module.includes('chart.js') || module.includes('chartjs')) return 'v/charts'
          if (module.startsWith('react') || module.startsWith('scheduler')) return 'v/react'

          return 'v/others' // All other dependencies
        }
      }
    }
  }
}

export default defineConfig(config)
