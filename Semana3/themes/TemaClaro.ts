import { MD3LightTheme } from 'react-native-paper'
const base = MD3LightTheme
export const temaClaro = {
  ...base,
  colors: {
    ...base.colors,
    ...{
      primary: '#0F766E',
      primaryContainer: '#CCFBF1',
      secondary: '#1D4ED8',
      secondaryContainer: '#DBEAFE',
      background: '#F8FAFC',
      surface: '#FFFFFF',
    },
  },
}
