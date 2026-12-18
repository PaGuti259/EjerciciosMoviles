import { Text, Pressable } from 'react-native'
export default function Boton({
  texto,
  onPress,
}: {
  texto: string
  onPress: () => void
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        width: '100%',
        backgroundColor: pressed ? '#005BBB' : '#007AFF',
        paddingVertical: 14,
        borderRadius: 10,
      })}
    >
      <Text
        style={{
          textAlign: 'center',
          fontSize: 16,
          fontWeight: '600',
          color: 'white',
        }}
      >
        {texto}
      </Text>
    </Pressable>
  )
}
