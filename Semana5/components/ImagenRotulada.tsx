import { ImageBackground, ImageSourcePropType, Text } from 'react-native'
import { useFonts } from 'expo-font'
export default function ImagenRotulada({
  foto,
  titulo,
  color,
}: {
  foto: ImageSourcePropType
  titulo: string
  color: string
}) {
  const [listo] = useFonts({
    Bebas: require('../assets/BebasNeue-Regular.ttf'),
  })
  if (!listo) return null
  return (
    <ImageBackground
      source={foto}
      style={{
        width: '100%',
        height: 200,
        marginVertical: 5,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text
        style={{
          color,
          fontFamily: 'Bebas',
          fontSize: 48,
          textShadowColor: '#000',
          textShadowOffset: { width: 2, height: 2 },
          textShadowRadius: 4.65,
        }}
      >
        {titulo}
      </Text>
    </ImageBackground>
  )
}
