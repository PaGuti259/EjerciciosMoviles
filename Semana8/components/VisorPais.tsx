import { View, Image, Text } from 'react-native'
import { Pais } from '../model/Pais'
export default function VisorPais({ pais }: { pais: Pais }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        padding: 12,
        marginHorizontal: 16,
        marginVertical: 6,
        borderRadius: 10,
        backgroundColor: 'white',
      }}
    >
      <Image
        source={{ uri: 'https://flagsapi.com/' + pais.id + '/flat/64.png' }}
        style={{
          width: 64,
          height: 48,
          backgroundColor: '#EEE',
          borderRadius: 4,
          marginRight: 12,
        }}
      />
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '600', color: '#333' }}>
          {pais.nombre}
        </Text>
        <Text style={{ fontSize: 14, color: '#555', marginTop: 2 }}>
          Probabilidad: {(pais.probabilidad * 100).toFixed(0)} %
        </Text>
      </View>
    </View>
  )
}
