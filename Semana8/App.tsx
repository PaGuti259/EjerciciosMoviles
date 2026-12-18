import { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Text, ActivityIndicator, FlatList, Alert } from 'react-native'
import { Paises } from './model/Pais'
import { obtenerProbabilidades } from './service/NombresService'
import ConsultadorNombre from './components/ConsultadorNombre'
import VisorPais from './components/VisorPais'
export default function App() {
  const [paises, setPaises] = useState<Paises>([])
  const [cargando, setCargando] = useState(false)
  async function accionConsultarNombre(nombre: string) {
    setCargando(true)
    try {
      setPaises(await obtenerProbabilidades(nombre))
    } catch (e) {
      Alert.alert(e instanceof Error ? e.message : String(e))
    } finally {
      setCargando(false)
    }
  }
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F3F4F6' }}>
      <ConsultadorNombre
        bloqueado={cargando}
        onConsultar={accionConsultarNombre}
      />
      {cargando ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={paises}
          keyExtractor={(p) => p.id}
          renderItem={({ item }) => <VisorPais pais={item} />}
          ListEmptyComponent={<Text>No se encontraron resultados</Text>}
        />
      )}
    </SafeAreaView>
  )
}
