import { useState, useEffect } from 'react'
import { Alert, View, ScrollView } from 'react-native'
import { Text, TextInput, Button } from 'react-native-paper'
import { Image } from 'expo-image'
import { router, useLocalSearchParams } from 'expo-router'
import { GlobalStyles as s } from '@/styles/GlobalStyles'
import { LugarCompleto } from '@/model/Lugar'
import { crearLugar, actualizarLugar } from '@/service/LugarService'
export default function EditorLugar() {
  const { lugar } = useLocalSearchParams<{ lugar?: string }>()
  const [lugarEditado, setLugarEditado] = useState<LugarCompleto>()
  const [nombre, setNombre] = useState('')
  const [pais, setPais] = useState('')
  const [ciudad, setCiudad] = useState('')
  const [urlFoto, setUrlFoto] = useState('')
  const [descripcion, setDescripcion] = useState('')
  function inicializarLugarEditado() {
    if (!lugar) return
    const datos: LugarCompleto = JSON.parse(lugar)
    setLugarEditado(datos)
    setNombre(datos.nombre)
    setPais(datos.pais)
    setCiudad(datos.ciudad)
    setUrlFoto(datos.foto)
    setDescripcion(datos.descripcion)
  }
  useEffect(inicializarLugarEditado, [lugar])
  function botonAceptarPulsado() {
    const datos = { nombre, pais, ciudad, foto: urlFoto, descripcion }
    const guardar = lugarEditado
      ? actualizarLugar(lugarEditado.id, datos)
      : crearLugar(datos)
    guardar.then(() => router.back()).catch((e) => Alert.alert(e.message))
  }
  return (
    <View style={s.contenedor}>
      <ScrollView
        contentContainerStyle={{ gap: 12, paddingBottom: 32 }}
        keyboardShouldPersistTaps="handled"
      >
        <Text variant="titleLarge" style={s.titulo}>
          {lugarEditado ? 'Editar Lugar' : 'Nuevo Lugar'}
        </Text>
        <Image
          source={urlFoto || require('@/assets/sin_imagen.png')}
          style={s.imagen}
          contentFit="cover"
        />
        <TextInput
          mode="outlined"
          label="Nombre"
          value={nombre}
          onChangeText={setNombre}
        />
        <TextInput
          mode="outlined"
          label="País"
          value={pais}
          onChangeText={setPais}
        />
        <TextInput
          mode="outlined"
          label="Ciudad"
          value={ciudad}
          onChangeText={setCiudad}
        />
        <TextInput
          mode="outlined"
          label="URL de la foto"
          value={urlFoto}
          onChangeText={setUrlFoto}
          keyboardType="url"
          autoCapitalize="none"
        />
        <TextInput
          mode="outlined"
          label="Descripción"
          value={descripcion}
          onChangeText={setDescripcion}
          multiline
          style={{ minHeight: 120 }}
        />
        <Button mode="contained" onPress={botonAceptarPulsado}>
          Aceptar
        </Button>
        <Button mode="outlined" onPress={() => router.dismissAll()}>
          Cancelar
        </Button>
      </ScrollView>
    </View>
  )
}
