import { View } from 'react-native'
import { Text, TextInput } from 'react-native-paper'
type Props = {
  rotulo: string
  placeholder: string
  value: string
  onChangeText: (v: string) => void
}
export default function CuadroTextoRotulado({ rotulo, ...props }: Props) {
  return (
    <View style={{ gap: 6 }}>
      <Text variant="titleSmall">{rotulo}</Text>
      <TextInput mode="outlined" {...props} />
    </View>
  )
}
