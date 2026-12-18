import { useCallback, useState } from 'react'
import { View, FlatList, Alert, Pressable } from 'react-native'
import { IconButton, Text } from 'react-native-paper'
import { Link, router, useFocusEffect } from 'expo-router'
import { GlobalStyles as s } from '@/styles/GlobalStyles'
import { Lugar } from '@/model/Lugar'
import { cargarLugares } from '@/service/LugarService'
import TarjetaLugar from '@/components/TarjetaLugar'
export default function Inicio() {
  const [listaLugares, setListaLugares] = useState<Lugar[]>([])
  function inicializarListaLugares() {
    cargarLugares()
      .then(setListaLugares)
      .catch((e) => Alert.alert(e.message))
  }
  useFocusEffect(useCallback(inicializarListaLugares, []))
  return (
    <View style={s.contenedor}>
      <Text variant="titleLarge" style={s.titulo}>
        Lugares del Mundo
      </Text>
      <FlatList
        data={listaLugares}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Link
            asChild
            href={{ pathname: '/DetalleLugar/[id]', params: { id: item.id } }}
            style={{ marginBottom: 12 }}
          >
            <Pressable>
              <TarjetaLugar lugar={item} />
            </Pressable>
          </Link>
        )}
      />
      <IconButton
        icon="plus"
        size={32}
        iconColor="white"
        containerColor="#2196F3"
        style={{ position: 'absolute', bottom: 20, right: 20 }}
        onPress={() => router.push('/EditorLugar')}
      />
    </View>
  )
}
