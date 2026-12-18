import { View, ScrollView, useColorScheme } from 'react-native'
import { TEMA_CLARO } from './themes/TemaClaro'
import { TEMA_OSCURO } from './themes/TemaOscuro'
import Cabecera from './components/Cabecera'
import Titulo from './components/Titulo'
import GaleriaFotos from './components/GaleriaFotos'
import GaleriaRutas from './components/GaleriaRutas'
import GaleriaAlojamientos from './components/GaleriaAlojamientos'
const LISTA_ACTIVIDADES = [
  require('./assets/actividad1.jpg'),
  require('./assets/actividad2.jpg'),
  require('./assets/actividad3.jpg'),
  require('./assets/actividad4.jpg'),
  require('./assets/actividad5.jpg'),
]
const RUTAS = {
  Albaicín: require('./assets/mejores1.jpg'),
  Sacromonte: require('./assets/mejores2.jpg'),
  'El Centro': require('./assets/mejores3.jpg'),
}
const LISTA_ALOJAMIENTOS = [
  require('./assets/alojamiento1.jpg'),
  require('./assets/alojamiento2.jpg'),
  require('./assets/alojamiento3.jpg'),
  require('./assets/alojamiento4.jpg'),
]
export default function App() {
  const tema = useColorScheme()
  const temaActivo = tema === 'dark' ? TEMA_OSCURO : TEMA_CLARO
  return (
    <View style={{ flex: 1, backgroundColor: temaActivo.colorFondo }}>
      <ScrollView>
        <Cabecera tema={tema} />
        <View style={{ flex: 1, padding: 15 }}>
          <Titulo texto="Qué hacer en Granada" color={temaActivo.colorTitulo} />
          <GaleriaFotos fotos={LISTA_ACTIVIDADES} />
          <Titulo texto="Las mejores rutas" color={temaActivo.colorTitulo} />
          <GaleriaRutas fotos={RUTAS} color={temaActivo.colorTextoFoto} />
          <Titulo
            texto="Los mejores alojamientos"
            color={temaActivo.colorTitulo}
          />
          <GaleriaAlojamientos fotos={LISTA_ALOJAMIENTOS} />
        </View>
      </ScrollView>
    </View>
  )
}
