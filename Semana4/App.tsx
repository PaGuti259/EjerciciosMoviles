import { View, Text, Image, ScrollView, StyleSheet } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import { useFonts } from 'expo-font'
const noticias = [
  {
    foto: require('./assets/partido1.jpg'),
    local: 'Granada CF',
    a: require('./assets/granada.png'),
    visitante: 'Deportivo',
    b: require('./assets/deportivo.png'),
    goles: [2, 0],
    titulo: 'El Granada vuelve a los puestos de ascenso',
    final: true,
  },
  {
    foto: require('./assets/partido2.jpg'),
    local: 'Sevilla',
    a: require('./assets/sevilla.png'),
    visitante: 'Betis',
    b: require('./assets/betis.png'),
    goles: [0, 0],
    titulo: 'Sin goles en el derby sevillano',
    final: false,
  },
  {
    foto: require('./assets/partido3.jpg'),
    local: 'Valladolid',
    a: require('./assets/valladolid.png'),
    visitante: 'Getafe',
    b: require('./assets/getafe.png'),
    goles: [5, 4],
    titulo: 'Partidazo con muchos goles en Pucela',
    final: false,
  },
]
export default function App() {
  const [listo] = useFonts({ Feast: require('./assets/Feast.ttf') })
  if (!listo) return null
  return (
    <View style={{ flex: 1 }}>
      <View style={s.toolbar}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <MaterialIcons name="menu" size={24} color="white" />
          <Text style={{ fontFamily: 'Feast', fontSize: 45, color: 'white' }}>
            DEPORTES
          </Text>
          <MaterialIcons name="person" size={24} color="white" />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 10 }}
        >
          {[
            'Fútbol',
            'Baloncesto',
            'Tenis',
            'Fórmula 1',
            'NBA',
            'Otros deportes',
          ].map((d) => (
            <Text key={d} style={s.botonRedondeado}>
              {d}
            </Text>
          ))}
        </ScrollView>
      </View>
      <ScrollView style={{ flex: 1 }}>
        {noticias.map((n) => (
          <View key={n.titulo}>
            <Image source={n.foto} style={{ width: '100%', height: 230 }} />
            <View style={{ flexDirection: 'row' }}>
              <View style={s.equipo}>
                <Image source={n.a} style={s.escudo} />
                <Text style={s.nombre}>{n.local}</Text>
              </View>
              <View
                style={{
                  flex: 1,
                  backgroundColor: n.final ? '#363434' : '#e21818',
                }}
              >
                <View style={{ padding: 10, flexDirection: 'row' }}>
                  <Text
                    style={[
                      s.gol,
                      { borderRightWidth: 1, borderColor: 'white' },
                    ]}
                  >
                    {n.goles[0]}
                  </Text>
                  <Text style={s.gol}>{n.goles[1]}</Text>
                </View>
                <Text
                  style={{
                    textAlign: 'center',
                    padding: 5,
                    color: 'white',
                    fontWeight: 'bold',
                    backgroundColor: n.final ? '#292929' : '#ce0000',
                  }}
                >
                  {n.final ? 'FINALIZADO' : 'EN JUEGO'}
                </Text>
              </View>
              <View style={s.equipo}>
                <Image source={n.b} style={s.escudo} />
                <Text style={s.nombre}>{n.visitante}</Text>
              </View>
            </View>
            <Text style={{ fontWeight: 'bold', fontSize: 25, padding: 10 }}>
              {n.titulo}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}
const s = StyleSheet.create({
  toolbar: {
    backgroundColor: '#e21818',
    paddingHorizontal: 20,
    paddingBottom: 10,
    paddingTop: 40,
    gap: 10,
  },
  botonRedondeado: {
    color: 'white',
    borderWidth: 1,
    borderColor: 'white',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  equipo: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
  },
  escudo: { width: 48, height: 48 },
  nombre: { color: '#adadad', fontWeight: 'bold', fontSize: 14 },
  gol: {
    width: '50%',
    fontSize: 32,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
})
