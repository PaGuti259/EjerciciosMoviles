import { Image, ImageSourcePropType } from 'react-native'
export default function FotoGaleria({ foto }: { foto: ImageSourcePropType }) {
  return (
    <Image
      source={foto}
      style={{ width: 250, height: 300, marginRight: 10, borderRadius: 10 }}
    />
  )
}
