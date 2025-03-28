// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { isProduction } from './vite.config.js'

const config = {
  plugins: { tailwindcss: {} },
}

if (isProduction) {
  config.plugins.autoprefixer = {}
  config.plugins.cssnano = {}
  config.plugins['postcss-variable-compress'] = {}
}

export default config
