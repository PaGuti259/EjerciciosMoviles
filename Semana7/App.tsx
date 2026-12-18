import { useEffect, useMemo, useState } from 'react'
import { FlatList } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Text, PaperProvider, Portal, FAB } from 'react-native-paper'
import { CURSOS } from './model/model'
import {
  inicializarCalificaciones,
  calcularMedia,
  subirNota,
  bajarNota,
  añadirAsignatura,
  borrarAsignatura,
} from './utils/CalificacionUtils'
import CuadroTextoRotulado from './components/CuadroTextoRotulado'
import CursoPicker from './components/CursoPicker'
import VisorCalificacion from './components/VisorCalificacion'
import FormularioNuevaAsignatura from './components/FormularioNuevaAsignatura'
export default function App() {
  const [nombre, setNombre] = useState('')
  const [apellidos, setApellidos] = useState('')
  const [curso, setCurso] = useState(CURSOS[0])
  const [calificaciones, setCalificaciones] = useState(() =>
    inicializarCalificaciones(curso),
  )
  const [fbAbierto, setFbAbierto] = useState(false)
  const [alertaVisible, setAlertaVisible] = useState(false)
  useEffect(() => setCalificaciones(inicializarCalificaciones(curso)), [curso])
  const notaMedia = useMemo(
    () => calcularMedia(calificaciones),
    [calificaciones],
  )
  function accionNuevaAsignatura() {
    setAlertaVisible(true)
  }
  return (
    <PaperProvider>
      <SafeAreaView
        style={{ flex: 1, padding: 20, gap: 16, backgroundColor: '#F4F6F8' }}
      >
        <Text
          variant="titleLarge"
          style={{ textAlign: 'center', fontWeight: 'bold' }}
        >
          Mis notas
        </Text>
        <CuadroTextoRotulado
          rotulo="Nombre"
          placeholder="Ejemplo: Juan Diego"
          value={nombre}
          onChangeText={setNombre}
        />
        <CuadroTextoRotulado
          rotulo="Apellidos"
          placeholder="Ejemplo: Bolívar Ramos"
          value={apellidos}
          onChangeText={setApellidos}
        />
        <CursoPicker rotulo="Curso" curso={curso} onChangeCurso={setCurso} />
        <FlatList
          data={calificaciones}
          keyExtractor={(c) => c.asignatura}
          renderItem={({ item }) => (
            <VisorCalificacion
              calificacion={item}
              onPressSubirNota={() =>
                setCalificaciones(subirNota(calificaciones, item.asignatura))
              }
              onPressBajarNota={() =>
                setCalificaciones(bajarNota(calificaciones, item.asignatura))
              }
              onPressBorrarAsignatura={() =>
                setCalificaciones(
                  borrarAsignatura(calificaciones, item.asignatura),
                )
              }
            />
          )}
        />
        <Text variant="titleLarge" style={{ textAlign: 'center' }}>
          Nota media: {Number(notaMedia.toFixed(2))}
        </Text>
        <Portal>
          <FAB.Group
            visible
            open={fbAbierto}
            onStateChange={({ open }) => setFbAbierto(open)}
            icon={fbAbierto ? 'close' : 'plus'}
            backdropColor="rgba(0,0,0,0.5)"
            actions={[
              {
                icon: 'plus',
                label: 'Nueva asignatura',
                onPress: accionNuevaAsignatura,
              },
              {
                icon: 'delete',
                label: 'Borrar notas',
                onPress: () =>
                  setCalificaciones(inicializarCalificaciones(curso)),
              },
            ]}
          />
          {alertaVisible && (
            <FormularioNuevaAsignatura
              cerrar={() => setAlertaVisible(false)}
              aceptar={(a) => {
                setCalificaciones(añadirAsignatura(calificaciones, a))
                setAlertaVisible(false)
              }}
            />
          )}
        </Portal>
      </SafeAreaView>
    </PaperProvider>
  )
}
