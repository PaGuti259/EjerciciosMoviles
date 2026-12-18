import { View, Text } from 'react-native'
import { getNivel } from '../service/NivelImcService'
import CajaImc from './CajaImc'
export default function Resultado({ imc }: { imc: number }) {
  const nivel = getNivel(imc)
  return (
    <View style={{ flex: 1, alignItems: 'center' }}>
      <Text
        style={{
          fontSize: 24,
          fontWeight: '700',
          color: '#2C3E50',
          marginBottom: 12,
          textAlign: 'center',
        }}
      >
        {nivel.categoria} ({imc.toFixed(1)})
      </Text>
      <Text
        style={{
          fontSize: 16,
          color: '#34495E',
          marginBottom: 16,
          textAlign: 'justify',
        }}
      >
        {nivel.consejo}
      </Text>
      <CajaImc idDestacado={nivel.id} />
    </View>
  )
}
