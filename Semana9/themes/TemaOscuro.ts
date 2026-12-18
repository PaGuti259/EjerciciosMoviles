import { MD3DarkTheme } from 'react-native-paper'
const base = MD3DarkTheme
export const temaOscuro = {
  ...base,
  roundness: 12,
  colors: {
    ...base.colors,
    ...{
      background: '#12131A',
      secondaryContainer: '#2A2F6C',
      onSecondaryContainer: '#E6E8FF',
      onSurface: '#F2F3FA',
      onSurfaceVariant: '#A6AAC8',
      elevation: {
        level0: 'transparent',
        level1: '#1A1C28',
        level2: '#20233A',
        level3: '#262A45',
        level4: '#2E3356',
        level5: '#373D6A',
      },
    },
  },
}
