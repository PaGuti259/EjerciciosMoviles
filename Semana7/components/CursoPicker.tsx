import { useEffect, useState } from 'react'
import { View } from 'react-native'
import { Text } from 'react-native-paper'
import { Picker } from '@react-native-picker/picker'
import { CURSOS, Curso } from '../model/model'
import { getCurso } from '../utils/CursoUtils'
type Props = { rotulo: string; curso: Curso; onChangeCurso: (c: Curso) => void }
export default function CursoPicker({ rotulo, curso, onChangeCurso }: Props) {
  const [idCursoSeleccionado, setIdCursoSeleccionado] = useState(curso.id)
  useEffect(
    () => onChangeCurso(getCurso(idCursoSeleccionado)),
    [idCursoSeleccionado],
  )
  return (
    <View style={{ gap: 6 }}>
      <Text variant="titleSmall">{rotulo}</Text>
      <View
        style={{
          borderWidth: 1,
          borderColor: '#79747E',
          borderRadius: 4,
          backgroundColor: '#FFFBFE',
        }}
      >
        <Picker
          selectedValue={idCursoSeleccionado}
          onValueChange={(v: string) => setIdCursoSeleccionado(v)}
          style={{ marginLeft: 8, color: '#1C1B1F' }}
        >
          {CURSOS.map((c) => (
            <Picker.Item key={c.id} label={c.nombre} value={c.id} />
          ))}
        </Picker>
      </View>
    </View>
  )
}
