import { FlatList, View, ImageSourcePropType } from 'react-native'
import ImagenRotulada from './ImagenRotulada'
export default function GaleriaRutas({
  fotos,
  color,
}: {
  fotos: Record<string, ImageSourcePropType>
  color: string
}) {
  const listaLugares = Object.keys(fotos)
  return (
    <View>
      <FlatList
        scrollEnabled={false}
        data={listaLugares}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <ImagenRotulada foto={fotos[item]} titulo={item} color={color} />
        )}
      />
    </View>
  )
}
