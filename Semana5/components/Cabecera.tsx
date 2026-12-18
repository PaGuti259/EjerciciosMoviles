import { Image } from 'react-native'
import { ColorSchemeName } from 'react-native'
const imagenes = {
  light: require('../assets/granada_light.jpg'),
  dark: require('../assets/granada_dark.jpg'),
}
type CabeceraProps = { tema: ColorSchemeName }
export default function Cabecera({ tema }: CabeceraProps) {
  const imagen = imagenes[tema === 'dark' ? 'dark' : 'light']
  return (
    <Image
      source={imagen}
      resizeMode="cover"
      style={{ width: '100%', height: 250 }}
    />
  )
}
