import { useEffect, useState } from 'react'
import { View } from 'react-native'
import { MD3Theme, PaperProvider } from 'react-native-paper'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { temaClaro } from './themes/TemaClaro'
import { temaOscuro } from './themes/TemaOscuro'
import AppRadio from './components/AppRadio'
export default function App() {
  const [tema, setTema] = useState<MD3Theme>()
  async function cargarTemaInicial() {
    const valor = await AsyncStorage.getItem('tema').catch(() => null)
    setTema(valor === 'oscuro' ? temaOscuro : temaClaro)
  }
  useEffect(() => {
    void cargarTemaInicial()
  }, [])
  if (!tema) return <View />
  return (
    <PaperProvider theme={tema}>
      <AppRadio tema={tema} setTema={setTema} />
    </PaperProvider>
  )
}
