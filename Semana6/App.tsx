import { useState } from 'react'
import { View, Text, Modal, Pressable, Alert } from 'react-native'
import CuadroTexto from './components/CuadroTexto'
import Boton from './components/Boton'
import Resultado from './components/Resultado'
import { getNivel } from './service/NivelImcService'
export default function App() {
  const [peso, setPeso] = useState('')
  const [altura, setAltura] = useState('')
  const [imc, setImc] = useState(-1)
  function calcularImc() {
    const valido = (v: string) =>
      /^\d+([.,]\d{1,2})?$/.test(v) && Number(v.replace(',', '.')) > 0
    if (!valido(peso)) return Alert.alert('Peso incorrecto')
    if (!valido(altura)) return Alert.alert('Altura incorrecta')
    const valor =
      Number(peso.replace(',', '.')) / Number(altura.replace(',', '.')) ** 2
    try {
      getNivel(valor)
      setImc(valor)
    } catch (e) {
      Alert.alert(String(e))
    }
  }
  return (
    <View style={{ flex: 1 }}>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          padding: 20,
          gap: 16,
          backgroundColor: '#F0F4F8',
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: 'bold',
            color: '#1F2937',
            marginTop: 32,
            marginBottom: 16,
          }}
        >
          Calculadora IMC
        </Text>
        <CuadroTexto
          icono="scale-bathroom"
          placeholder="Introduce tu peso en kilos"
          value={peso}
          onChangeText={setPeso}
        />
        <CuadroTexto
          icono="human-male-height"
          placeholder="Introduce tu altura en metros"
          value={altura}
          onChangeText={setAltura}
        />
        <Boton texto="Calcular IMC" onPress={calcularImc} />
      </View>
      {imc !== -1 && (
        <>
          <Pressable
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              backgroundColor: '#00000080',
              zIndex: 80,
            }}
          />
          <Modal
            transparent
            animationType="slide"
            onRequestClose={() => setImc(-1)}
          >
            <Pressable style={{ flex: 1 }} onPress={() => setImc(-1)} />
            <View
              style={{
                position: 'absolute',
                bottom: 0,
                width: '100%',
                backgroundColor: 'white',
                borderTopLeftRadius: 24,
                borderTopRightRadius: 24,
                height: '70%',
                padding: 10,
              }}
            >
              <Resultado imc={imc} />
            </View>
          </Modal>
        </>
      )}
    </View>
  )
}
