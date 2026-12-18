import { useState } from 'react'
import { Dialog, Text, TextInput, Button } from 'react-native-paper'
export default function FormularioNuevaAsignatura({
  cerrar,
  aceptar,
}: {
  cerrar: () => void
  aceptar: (s: string) => void
}) {
  const [nombreAsignatura, setNombreAsignatura] = useState('')
  return (
    <Dialog visible onDismiss={cerrar}>
      <Dialog.Icon icon="book-open-variant" />
      <Dialog.Title>Nueva asignatura</Dialog.Title>
      <Dialog.Content>
        <Text variant="bodyMedium">
          Introduce el nombre de la asignatura que quieres añadir:
        </Text>
        <TextInput
          left={<TextInput.Icon icon="book-education-outline" />}
          placeholder="Nombre de la asignatura"
          value={nombreAsignatura}
          onChangeText={setNombreAsignatura}
        />
      </Dialog.Content>
      <Dialog.Actions>
        <Button mode="text" onPress={cerrar}>
          Cancelar
        </Button>
        <Button
          mode="contained"
          icon="check"
          disabled={!nombreAsignatura.trim()}
          onPress={() => aceptar(nombreAsignatura.trim())}
        >
          Aceptar
        </Button>
      </Dialog.Actions>
    </Dialog>
  )
}
