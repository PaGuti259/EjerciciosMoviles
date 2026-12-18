import { View, Text } from 'react-native'
import { NivelImc } from '../model/NivelImc'
export default function VisorNivel({
  nivel,
  seleccionado,
}: {
  nivel: NivelImc
  seleccionado: boolean
}) {
  return (
    <View
      style={{
        width: '100%',
        paddingVertical: 7,
        paddingHorizontal: 15,
        borderRadius: 20,
        marginVertical: 5,
        backgroundColor: nivel.color,
        opacity: seleccionado ? 1 : 0.4,
        borderWidth: seleccionado ? 2 : 0,
        borderColor: '#00000040',
      }}
    >
      <Text style={{ fontSize: 14, color: '#1A1A1A' }}>
        {nivel.categoria} ({nivel.extremoInferior}-{nivel.extremoSuperior})
      </Text>
    </View>
  )
}
