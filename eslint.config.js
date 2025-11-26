// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import tseslint from 'typescript-eslint'
import { config as base } from './fe-base/eslint.config.js'

export default tseslint.config(
  {
    ignores: ['dist/', 'packages/icons/', 'packages/ai-gen-test/', 'shadcn/', 'ui-docs/', '**/*.js']
  },
  ...base
)
