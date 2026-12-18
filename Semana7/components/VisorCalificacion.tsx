import { View } from 'react-native'
import { Text, IconButton } from 'react-native-paper'
import { Calificacion } from '../model/model'
type Props = {
  calificacion: Calificacion
  onPressSubirNota: () => void
  onPressBajarNota: () => void
  onPressBorrarAsignatura: () => void
}
export default function VisorCalificacion({
  calificacion,
  onPressSubirNota,
  onPressBajarNota,
  onPressBorrarAsignatura,
}: Props) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E9EEF3',
        marginVertical: 6,
        borderRadius: 8,
      }}
    >
      <IconButton
        icon="delete"
        size={24}
        iconColor="gray"
        onPress={onPressBorrarAsignatura}
      />
      <Text variant="titleMedium" style={{ flex: 1 }}>
        {calificacion.asignatura}
      </Text>
      <IconButton
        icon="minus"
        size={24}
        iconColor="white"
        containerColor="#D32F2F"
        onPress={onPressBajarNota}
      />
      <Text
        variant="headlineMedium"
        style={{ fontSize: 25, fontWeight: 'bold' }}
      >
        {calificacion.nota}
      </Text>
      <IconButton
        icon="plus"
        size={24}
        iconColor="white"
        containerColor="#2E7D32"
        onPress={onPressSubirNota}
      />
    </View>
  )
}
