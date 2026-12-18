import { useState, useEffect } from 'react'
import { Alert, View, Modal, FlatList } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  Text,
  Searchbar,
  Switch,
  IconButton,
  MD3Theme,
} from 'react-native-paper'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { temaClaro } from '../themes/TemaClaro'
import { temaOscuro } from '../themes/TemaOscuro'
import { Emisora, Emisoras } from '../model/Types'
import { consultarEmisoras } from '../repository/RadioRepository'
import EmisoraCard from './EmisoraCard'
import Reproductor from './Reproductor'
export default function AppRadio({
  tema,
  setTema,
}: {
  tema: MD3Theme
  setTema: (tema: MD3Theme) => void
}) {
  const [emisora, setEmisora] = useState<Emisora>()
  const [busqueda, setBusqueda] = useState('')
  const [listaEmisoras, setListaEmisoras] = useState<Emisoras>([])
  const [temaOscuroActivado, setTemaOscuroActivado] = useState(
    tema === temaOscuro,
  )
  function cambiarTema() {
    setTema(temaOscuroActivado ? temaOscuro : temaClaro)
    AsyncStorage.setItem('tema', temaOscuroActivado ? 'oscuro' : 'claro').catch(
      (e) => Alert.alert(String(e)),
    )
  }
  useEffect(cambiarTema, [temaOscuroActivado])
  async function accionConsultarEmisoras() {
    try {
      setListaEmisoras(await consultarEmisoras(busqueda))
    } catch (e) {
      Alert.alert(String(e))
    }
  }
  return (
    <SafeAreaView
      style={{
        flex: 1,
        padding: 16,
        gap: 12,
        backgroundColor: tema.colors.background,
      }}
    >
      <Text variant="titleLarge" style={{ textAlign: 'center' }}>
        Radios del Mundo
      </Text>
      <Searchbar
        value={busqueda}
        onChangeText={setBusqueda}
        onSubmitEditing={accionConsultarEmisoras}
        onIconPress={accionConsultarEmisoras}
      />
      <FlatList
        data={listaEmisoras}
        keyExtractor={(e) => e.id}
        renderItem={({ item }) => (
          <EmisoraCard emisora={item} setEmisora={setEmisora} />
        )}
      />
      {emisora && (
        <Modal
          transparent
          animationType="slide"
          onRequestClose={() => setEmisora(undefined)}
        >
          <Reproductor emisora={emisora} setEmisora={setEmisora} />
        </Modal>
      )}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          alignItems: 'center',
        }}
      >
        <IconButton
          icon="weather-sunny"
          size={20}
          disabled={temaOscuroActivado}
        />
        <Switch
          value={temaOscuroActivado}
          onValueChange={setTemaOscuroActivado}
        />
        <IconButton
          icon="weather-night"
          size={20}
          disabled={!temaOscuroActivado}
        />
      </View>
    </SafeAreaView>
  )
}
