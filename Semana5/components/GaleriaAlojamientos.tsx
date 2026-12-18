import { FlatList, ImageSourcePropType } from 'react-native'
import FotoAlojamiento from './FotoAlojamiento'
export default function GaleriaAlojamientos({
  fotos,
}: {
  fotos: ImageSourcePropType[]
}) {
  return (
    <FlatList
      scrollEnabled={false}
      data={fotos}
      numColumns={2}
      keyExtractor={(_, i) => String(i)}
      renderItem={({ item }) => <FotoAlojamiento foto={item} />}
    />
  )
}
