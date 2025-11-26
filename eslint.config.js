// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { config as base } from 'fe-base/eslint.config'

export default tseslint.config(
  {
    ignores: ['dist/', 'packages/icons/', 'packages/ai-gen-test/', 'shadcn/', 'ui-docs/', '**/*.js']
  },
  ...base
)
