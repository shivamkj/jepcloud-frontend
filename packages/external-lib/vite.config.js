// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { basename, parse, resolve } from 'path'
import { defineConfig } from 'vite'

/* eslint-disable no-undef */

const entryFile = process.argv[4]
console.info('Building ', entryFile)

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, entryFile),
      formats: ['es'],
      fileName: parse(basename(entryFile)).name,
    },
  },
})
