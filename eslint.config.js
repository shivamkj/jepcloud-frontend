// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import tseslint from 'typescript-eslint'
import { config as base } from './fe-base/eslint.config.js'

export default tseslint.config(
  {
    ignores: ['dist/', 'fe-base/icons/', 'fe-base/ai-gen-test/', 'shadcn/', '**/*.js']
  },
  ...base,
  {
    rules: {
      '@cspell/spellchecker': ['warn', { configFile: new URL('./cspell.config.yaml', import.meta.url).toString() }]
    }
  }
)
