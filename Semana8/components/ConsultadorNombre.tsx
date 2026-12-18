import { useState } from 'react'
import { View, Text, TextInput, Pressable } from 'react-native'
export default function ConsultadorNombre({
  bloqueado,
  onConsultar,
}: {
  bloqueado: boolean
  onConsultar: (nombre: string) => void
}) {
  const [nombre, setNombre] = useState('')
  return (
    <View style={{ padding: 20, flexDirection: 'row', gap: 20 }}>
      <TextInput
        readOnly={bloqueado}
        value={nombre}
        onChangeText={setNombre}
        style={{
          flex: 1,
          opacity: bloqueado ? 0.4 : 1,
          backgroundColor: 'white',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderRadius: 8,
          borderColor: '#D1D5DB',
          borderWidth: 1,
          fontSize: 16,
          color: '#111827',
        }}
      />
      <Pressable
        disabled={bloqueado}
        onPress={() => onConsultar(nombre)}
        style={({ pressed }) => ({
          backgroundColor: pressed ? '#1E40AF' : '#2563EB',
          opacity: bloqueado ? 0.4 : pressed ? 0.85 : 1,
          paddingVertical: 14,
          paddingHorizontal: 32,
          borderRadius: 8,
        })}
      >
        <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>
          Consultar
        </Text>
      </Pressable>
    </View>
  )
}
