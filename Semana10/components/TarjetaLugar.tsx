import { View, Text, StyleSheet } from 'react-native'
import { ImageBackground } from 'expo-image'
import { Lugar } from '../model/Lugar'
export default function TarjetaLugar({ lugar }: { lugar: Lugar }) {
  return (
    <View style={s.contenedor}>
      <ImageBackground
        style={s.imagen}
        source={lugar.foto || require('../assets/sin_imagen.png')}
        contentFit="cover"
      >
        <View style={s.columna}>
          <Text style={s.titulo}>{lugar.nombre}</Text>
          <Text style={s.subtitulo}>
            {lugar.ciudad}, {lugar.pais}
          </Text>
        </View>
      </ImageBackground>
    </View>
  )
}
const s = StyleSheet.create({
  contenedor: {
    width: '100%',
    height: 150,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#e8ebf0',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    marginBottom: 12,
  },
  imagen: { flex: 1, justifyContent: 'flex-end' },
  columna: { backgroundColor: 'rgba(0,0,0,0.5)', padding: 10 },
  titulo: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
    textTransform: 'capitalize',
  },
  subtitulo: { color: '#d1d5db', fontSize: 14 },
})
