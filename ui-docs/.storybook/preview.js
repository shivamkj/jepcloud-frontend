// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { addons } from '@storybook/preview-api'
import { DARK_MODE_EVENT_NAME } from 'storybook-dark-mode'
import 'ui/styles.css'
import './storybook.css'

const channel = addons.getChannel()

channel.on(DARK_MODE_EVENT_NAME, (mode) => {
  document.documentElement.style.colorScheme = mode ? 'dark' : 'light'
})

const DARK_BG = 'rgb(11 17 30)'

/** @type { import('@storybook/react').Preview } */
export default {
  parameters: {
    // https://storybook.js.org/addons/storybook-dark-mode
    darkMode: {
      classTarget: 'html',
      stylePreview: true,
      dark: {
        appBg: DARK_BG,
        barBg: DARK_BG,
        appContentBg: DARK_BG,
        buttonBg: DARK_BG,
        inputBg: DARK_BG,
      },
      current: 'dark', // initial theme
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [],
}
