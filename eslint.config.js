// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import tseslint from 'typescript-eslint'
import { getConfig } from './fe-base/eslint.config.js'

const ignores = ['dist/', 'fe-base/icons/', 'packages/ai-gen-test/', 'shadcn/', '**/*.js']

export default tseslint.config(...getConfig(ignores, import.meta))
