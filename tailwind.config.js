// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import config from './fe-base/tailwind.config.js'

const isProduction = process.env.NODE_ENV === 'production'

const packageConfig = {
  ...config,
  content: ['index.html', 'packages/*/src/**/*.{js,jsx,ts,tsx}', 'fe-base/{core,ui}/**/*.{js,jsx,ts,tsx}']
}

if (!isProduction) {
  packageConfig.content.push('shadcn/src/**/*.{js,jsx,ts,tsx}')
}

module.exports = packageConfig
