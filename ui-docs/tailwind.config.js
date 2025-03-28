// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import base from '../tailwind.config'

/** @type {import('tailwindcss').Config} */
export default {
  presets: [base],
  content: ['../src/**/*.{js,jsx,ts,tsx}', '../core/{src,ui}/**/*.{js,jsx,ts,tsx}', 'src/**/*.{js,jsx,ts,tsx}'],
}
