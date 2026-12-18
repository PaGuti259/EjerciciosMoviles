import { Text } from 'react-native'
export default function Titulo({
  texto,
  color,
}: {
  texto: string
  color: string
}) {
  return (
    <Text
      style={{ color, fontSize: 24, fontWeight: 'bold', marginVertical: 20 }}
    >
      {texto}
    </Text>
  )
}
