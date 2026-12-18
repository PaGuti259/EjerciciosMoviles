import { useCallback, useState } from 'react'
import { Alert, ScrollView, View } from 'react-native'
import { Image } from 'expo-image'
import { Text, Button, IconButton } from 'react-native-paper'
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router'
import { GlobalStyles as s } from '@/styles/GlobalStyles'
import { LugarCompleto } from '@/model/Lugar'
import { cargarLugarCompleto, borrarLugar } from '@/service/LugarService'
export default function DetalleLugar() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const [lugar, setLugar] = useState<LugarCompleto>()
  function inicializarLugarCompleto() {
    cargarLugarCompleto(id)
      .then(setLugar)
      .catch((e) => Alert.alert(e.message))
  }
  useFocusEffect(useCallback(inicializarLugarCompleto, [id]))
  function botonBorrarPulsado() {
    Alert.alert(
      'Se va a borrar el lugar. ¿Desea continuar?',
      'El lugar eliminado no podrá ser recuperado',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Aceptar',
          onPress: () =>
            borrarLugar(id)
              .then(() => router.back())
              .catch((e) => Alert.alert(e.message)),
        },
      ],
    )
  }
  function botonEditarPulsado() {
    router.push({
      pathname: '/EditorLugar',
      params: { lugar: JSON.stringify(lugar) },
    })
  }
  return (
    <View style={s.contenedor}>
      {lugar && (
        <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
          <Text variant="titleLarge" style={s.titulo}>
            {lugar.nombre}
          </Text>
          <Image
            source={lugar.foto || require('@/assets/sin_imagen.png')}
            contentFit="cover"
            style={s.imagen}
          />
          <Text variant="bodyMedium">{lugar.descripcion}</Text>
          <Button onPress={() => router.back()}>Salir</Button>
          <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
            <IconButton
              icon="delete"
              iconColor="white"
              containerColor="#ef4444"
              size={32}
              onPress={botonBorrarPulsado}
            />
            <IconButton
              icon="pencil"
              iconColor="white"
              containerColor="#10b981"
              size={32}
              onPress={botonEditarPulsado}
            />
          </View>
        </ScrollView>
      )}
    </View>
  )
}
