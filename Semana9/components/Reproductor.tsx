import { useEffect, useRef, useState } from 'react'
import { View, Pressable, Image, Alert } from 'react-native'
import { Text, Icon, IconButton, useTheme } from 'react-native-paper'
import Slider from '@react-native-community/slider'
import { Audio } from 'expo-av'
import { Emisora } from '../model/Types'
export default function Reproductor({
  emisora,
  setEmisora,
}: {
  emisora: Emisora
  setEmisora: (e: undefined) => void
}) {
  const { colors } = useTheme()
  const radio = useRef(new Audio.Sound())
  const [reproduciendo, setReproduciendo] = useState<boolean | undefined>(false)
  const [volumen, setVolumen] = useState(1)
  useEffect(() => {
    const sonido = radio.current
    return () => {
      void sonido.unloadAsync()
    }
  }, [])
  useEffect(() => {
    if (reproduciendo) void radio.current.setVolumeAsync(volumen)
  }, [volumen, reproduciendo])
  async function reproducir() {
    setReproduciendo(undefined)
    try {
      await radio.current.loadAsync(
        { uri: emisora.url },
        { shouldPlay: true, volume: volumen },
      )
      setReproduciendo(true)
    } catch (e) {
      setReproduciendo(false)
      Alert.alert(String(e))
    }
  }
  async function detenerReproduccion() {
    await radio.current.unloadAsync()
    setReproduciendo(false)
  }
  function playPulsado() {
    if (reproduciendo) detenerReproduccion()
    else if (reproduciendo === false) reproducir()
  }
  return (
    <View style={{ flex: 1 }}>
      <Pressable
        style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' }}
        onPress={() => {
          setEmisora(undefined)
        }}
      />
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          padding: 4,
          backgroundColor: colors.elevation.level3,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          alignItems: 'center',
        }}
      >
        <Image
          source={{ uri: emisora.icono }}
          style={{ width: '100%', aspectRatio: 1 }}
          resizeMode="contain"
        />
        <Text variant="titleLarge">{emisora.nombre}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Image
            style={{ width: 32, height: 32 }}
            source={{
              uri:
                'https://flagsapi.com/' + emisora.codigoPais + '/flat/32.png',
            }}
          />
          <Text>{emisora.pais}</Text>
        </View>
        <IconButton
          icon={reproduciendo ? 'pause-circle' : 'play-circle'}
          size={54}
          iconColor={colors.primary}
          loading={reproduciendo === undefined}
          onPress={playPulsado}
        />
        <View
          style={{ flexDirection: 'row', alignItems: 'center', padding: 12 }}
        >
          <Icon source="volume-low" size={22} color={colors.onSurfaceVariant} />
          <Slider
            style={{ flex: 1 }}
            minimumValue={0}
            maximumValue={1}
            step={0.01}
            value={volumen}
            onValueChange={setVolumen}
          />
          <Icon
            source="volume-high"
            size={22}
            color={colors.onSurfaceVariant}
          />
        </View>
      </View>
    </View>
  )
}
