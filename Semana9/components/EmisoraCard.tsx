import { FlatList } from 'react-native'
import { Avatar, Card, Chip } from 'react-native-paper'
import { Emisora } from '../model/Types'
export default function EmisoraCard({
  emisora,
  setEmisora,
}: {
  emisora: Emisora
  setEmisora: (e: Emisora) => void
}) {
  return (
    <Card style={{ marginVertical: 6 }} onPress={() => setEmisora(emisora)}>
      <Card.Title
        title={emisora.nombre}
        subtitle={emisora.pais + ' (' + emisora.idioma + ')'}
        left={() => <Avatar.Image size={44} source={{ uri: emisora.icono }} />}
      />
      <Card.Content>
        <FlatList
          numColumns={4}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
          data={emisora.tags}
          keyExtractor={(_, i) => String(i)}
          renderItem={({ item }) => (
            <Chip compact style={{ margin: 2, flexShrink: 1 }}>
              {item}
            </Chip>
          )}
        />
      </Card.Content>
    </Card>
  )
}
