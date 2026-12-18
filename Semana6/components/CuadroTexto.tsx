import { View, TextInput } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons'
type Icono = React.ComponentProps<typeof MaterialCommunityIcons>['name']
type Props = {
  icono: Icono
  placeholder: string
  value: string
  onChangeText: (v: string) => void
}
export default function CuadroTexto({ icono, ...props }: Props) {
  return (
    <View
      style={{
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#CCC',
        backgroundColor: '#FFF',
        borderRadius: 10,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 16,
      }}
    >
      <MaterialCommunityIcons name={icono} size={24} color="#1F2937" />
      <TextInput
        {...props}
        keyboardType="decimal-pad"
        style={{
          flex: 1,
          fontSize: 16,
          color: '#1F2937',
          padding: 0,
          marginLeft: 8,
        }}
      />
    </View>
  )
}
