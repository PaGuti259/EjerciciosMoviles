import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Image,
  StyleSheet,
  Platform,
  Alert,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Picker } from '@react-native-picker/picker'
import BouncyCheckbox from 'react-native-bouncy-checkbox'
import { MaterialIcons } from '@expo/vector-icons'
const borde = { borderColor: '#e7e5e5ff', borderWidth: 1, borderRadius: 8 }
const boton = {
  marginTop: 24,
  paddingVertical: 16,
  width: 150,
  borderRadius: 25,
}
const styles = StyleSheet.create({
  contenedorSecundario: {
    backgroundColor: '#f5f3f3ff',
    width: '100%',
    padding: 12,
  },
  contenedorFormulario: { backgroundColor: 'white', padding: 20, gap: 12 },
  cuadroTexto: { ...borde, paddingVertical: 10, paddingHorizontal: 20 },
  contenedorPicker: borde,
  colorGris: { color: '#8c8c8c' },
  estiloBoton: { ...boton, backgroundColor: '#e45151ff' },
  estiloBotonPulsado: { ...boton, backgroundColor: '#c13b3b' },
  textoBoton: { color: 'white', fontWeight: 'bold', textAlign: 'center' },
  fab: {
    position: 'absolute',
    bottom: 40,
    right: 30,
    borderRadius: 28,
    width: 56,
    height: 56,
  },
  textoFab: { color: 'white', fontSize: 24, margin: 'auto' },
})
export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <Image
          source={require('./assets/register_now.png')}
          resizeMode="contain"
          style={{ width: '100%', height: 200 }}
        />
        <ScrollView style={styles.contenedorSecundario}>
          <View style={styles.contenedorFormulario}>
            <TextInput
              style={styles.cuadroTexto}
              placeholder="Introduce tu nombre"
              maxLength={100}
            />
            <TextInput
              style={styles.cuadroTexto}
              placeholder="Apellidos"
              maxLength={100}
            />
            <TextInput
              style={styles.cuadroTexto}
              placeholder="Teléfono"
              keyboardType="numeric"
              maxLength={9}
            />
            <TextInput
              style={styles.cuadroTexto}
              placeholder="Correo electrónico"
              keyboardType="email-address"
            />
            <TextInput
              style={styles.cuadroTexto}
              placeholder="Contraseña"
              secureTextEntry
              maxLength={12}
            />
            <TextInput
              style={[styles.cuadroTexto, { height: 100, width: '100%' }]}
              placeholder="Observaciones"
              multiline
              numberOfLines={5}
              maxLength={100}
            />
            <View style={styles.contenedorPicker}>
              <Picker style={styles.colorGris}>
                {Object.entries({
                  ne: '— Nivel de estudios —',
                  eso: 'Secundaria',
                  bh: 'Bachillerato',
                  fp: 'Ciclo de FP',
                  uni: 'Universidad',
                  nada: 'Sin estudios',
                }).map(([value, label]) => (
                  <Picker.Item key={value} value={value} label={label} />
                ))}
              </Picker>
            </View>
            <Text style={styles.colorGris}>
              Pulsando el siguiente botón, el usuario se hace responsable de
              hacer un uso correcto del portal, sin subir contenidos que
              supongan un incumplimiento de las leyes de protección de datos ni
              de la propiedad intelectual.
            </Text>
            <BouncyCheckbox
              size={16}
              fillColor="red"
              unFillColor="white"
              text="He leído y acepto los términos"
              textStyle={{ textDecorationLine: 'none' }}
            />
            <Pressable
              style={({ pressed }) =>
                pressed ? styles.estiloBotonPulsado : styles.estiloBoton
              }
              onPress={() => console.log('Botón pulsado')}
            >
              <Text style={styles.textoBoton}>Registrar</Text>
            </Pressable>
            <Text style={styles.colorGris}>
              Al pulsar el botón sus datos personales serán proporcionados a
              nuestro proveedor de publicidad, que insertará anuncios de su
              interés durante el uso de la aplicación. Para dejar de ver
              anuncios, deberá adquirir la versión de pago de la app en la{' '}
              {Platform.OS === 'android' ? 'Play Store' : 'Apple Store'}.
            </Text>
          </View>
        </ScrollView>
      </View>
      <Pressable
        style={({ pressed }) => [
          styles.fab,
          { backgroundColor: pressed ? '#cc7000' : 'orange' },
        ]}
        onPress={() =>
          Alert.alert(
            'FAB pulsado',
            '',
            ['Aceptar', 'Cancelar'].map((text) => ({
              text,
              onPress: () => console.log(text),
            })),
          )
        }
      >
        <MaterialIcons name="share" style={styles.textoFab} />
      </Pressable>
    </SafeAreaView>
  )
}
