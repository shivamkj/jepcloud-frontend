// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import animation from 'tailwindcss-animate'
import colors from 'tailwindcss/colors'
import defaultTheme from 'tailwindcss/defaultTheme'
import { isProduction } from './vite.config'

/** @type {import('tailwindcss').Config} */
const config = {
  content: ['index.html', 'packages/*/src/**/*.{js,jsx,ts,tsx}'],
  corePlugins: {
    space: false,
  },
  theme: {
    colors: {
      inherit: 'inherit',
      current: 'current',
      transparent: 'transparent',
      white: '#ffffff',
      black: '#000000',
      primary: colors.blue,
      gray: {
        10: 'rgb(var(--gray-10))',
        50: 'rgb(var(--gray-50))',
        100: 'rgb(var(--gray-100))',
        200: 'rgb(var(--gray-200))',
        300: 'rgb(var(--gray-300))',
        400: 'rgb(var(--gray-400))',
        500: 'rgb(var(--gray-500))',
        600: 'rgb(var(--gray-600))',
        700: 'rgb(var(--gray-700))',
        800: 'rgb(var(--gray-800))',
        900: 'rgb(var(--gray-900))',
        950: 'rgb(var(--gray-950))',
      },
      red: colors.red,
      orange: colors.orange,
      yellow: colors.yellow,
      green: colors.green,
      teal: colors.teal,
      pink: colors.pink,
      rose: colors.rose,
    },
    fontWeight: { light: 300, normal: 400, medium: 500, semibold: 600 },
    extend: {
      fontFamily: { sans: ['Montserrat', ...defaultTheme.fontFamily.sans] },
      boxShadow: {
        // c stands for custom, so below one is custom xl
        cxl: '1px 3px 9px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'slide-in': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        'slide-in': 'slide-in 0.3s ease-out',
      },
    },
  },
  darkMode: 'class',
  plugins: [animation],
}

if (!isProduction) {
  config.content.push('shadcn/src/**/*.{js,jsx,ts,tsx}')
}

export default config
