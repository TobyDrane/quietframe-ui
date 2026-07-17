import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming/create'

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Quietframe UI',
    brandTarget: '_self',
    colorPrimary: '#287cf5',
    colorSecondary: '#287cf5',
    appBg: '#f3f2ef',
    appContentBg: '#fcfcfb',
    appPreviewBg: '#f3f2ef',
    appBorderColor: '#e5e5e2',
    appBorderRadius: 10,
    textColor: '#29292d',
    textMutedColor: '#74747d',
    barTextColor: '#74747d',
    barSelectedColor: '#287cf5',
    barHoverColor: '#29292d',
    inputBg: '#ffffff',
    inputBorder: '#d6d6d1',
    inputTextColor: '#29292d',
    inputBorderRadius: 8,
  }),
})
