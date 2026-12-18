import { FlatList, View, ImageSourcePropType } from 'react-native'
import FotoGaleria from './FotoGaleria'
export default function GaleriaFotos({
  fotos,
}: {
  fotos: ImageSourcePropType[]
}) {
  return (
    <View style={{ height: 300 }}>
      <FlatList
        horizontal
        data={fotos}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) => <FotoGaleria foto={item} />}
      />
    </View>
  )
}
