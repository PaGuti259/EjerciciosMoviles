import { Image, ImageSourcePropType } from 'react-native'
export default function FotoAlojamiento({
  foto,
}: {
  foto: ImageSourcePropType
}) {
  return (
    <Image
      source={foto}
      style={{ width: '50%', flexShrink: 1, aspectRatio: 1, margin: 5 }}
    />
  )
}
