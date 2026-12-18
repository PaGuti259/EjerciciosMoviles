import { View, ScrollView, useColorScheme } from 'react-native'
import {
  PaperProvider,
  useTheme,
  Appbar,
  Avatar,
  Searchbar,
  SegmentedButtons,
  Card,
  Badge,
  Chip,
  ProgressBar,
  Surface,
  List,
  Divider,
  TextInput,
  Text,
  Button,
  FAB,
} from 'react-native-paper'
import { temaClaro } from './themes/TemaClaro'
import { temaOscuro } from './themes/TemaOscuro'
export function getRootComponent() {
  return (
    <PaperProvider theme={useColorScheme() === 'dark' ? temaOscuro : temaClaro}>
      <App />
    </PaperProvider>
  )
}
export default function App() {
  const { colors: c, roundness } = useTheme()
  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <Appbar.Header elevated style={{ backgroundColor: c.primary }}>
        <Appbar.Action icon="menu" iconColor={c.onPrimary} />
        <Appbar.Content
          title="Excursiones Roberto"
          titleStyle={{ color: c.onPrimary, fontWeight: 'bold' }}
        />
        <Appbar.Action icon="bell-outline" iconColor={c.onPrimary} />
        <Avatar.Icon
          icon="account"
          size={36}
          style={{ marginRight: 12, backgroundColor: c.secondary }}
        />
      </Appbar.Header>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 100, gap: 16 }}
      >
        <Searchbar
          value=""
          placeholder="Buscar ofertas"
          iconColor={c.onSurface}
          placeholderTextColor={c.onSurfaceVariant}
          inputStyle={{ color: c.onSurface }}
          style={{
            marginTop: 8,
            backgroundColor: c.background,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: c.outline,
          }}
        />
        <SegmentedButtons
          style={{ marginTop: 8 }}
          value="ofertas"
          onValueChange={() => {}}
          buttons={[
            { value: 'home', label: 'Inicio', icon: 'home-outline' },
            { value: 'ofertas', label: 'Ofertas', icon: 'chart-line' },
            { value: 'settings', label: 'Ajustes', icon: 'cog-outline' },
          ]}
        />
        <Card
          mode="elevated"
          elevation={2}
          style={{ marginTop: 8, backgroundColor: c.surface }}
        >
          <Card.Cover source={require('./assets/alhambra.jpg')} />
          <Card.Title
            title="Visita la Alhambra"
            subtitle="Granada, España"
            left={() => (
              <Avatar.Icon
                icon="castle"
                size={42}
                style={{ backgroundColor: c.primaryContainer }}
              />
            )}
            right={() => (
              <Badge style={{ marginRight: 16 }}>Alta demanda</Badge>
            )}
          />
          <Card.Content>
            <Text variant="bodyMedium">
              La Alhambra es un conjunto monumental de origen nazarí situado en
              Granada, reconocido por su impresionante arquitectura, jardines y
              palacios.
            </Text>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: 8,
                marginTop: 16,
              }}
            >
              <Chip icon="check-circle">Activo</Chip>
              <Chip icon="calendar">Fechas libres</Chip>
              <Chip icon="star-outline">Favorito</Chip>
            </View>
            <Text style={{ marginTop: 20 }}>Plazas libres</Text>
            <ProgressBar
              progress={0.72}
              color={c.primary}
              style={{ marginTop: 8 }}
            />
            <Card.Actions>
              <Button>Cancelar</Button>
              <Button>Abrir</Button>
            </Card.Actions>
          </Card.Content>
        </Card>
        <Surface
          elevation={2}
          style={{
            marginTop: 8,
            backgroundColor: c.surface,
            borderRadius: roundness,
          }}
        >
          <List.Item
            title="Notificaciones"
            description="Recibir avisos de nuevas ofertas"
            left={(p) => <List.Icon {...p} icon="bell-outline" />}
          />
          <Divider />
          <List.Item
            title="Tema"
            description="Cambiar el tema de colores de la app"
            left={(p) => <List.Icon {...p} icon="palette-outline" />}
          />
        </Surface>
        <TextInput
          mode="outlined"
          label="Presupuesto disponible"
          style={{ marginTop: 8 }}
          left={<TextInput.Icon icon="cash" />}
          right={<TextInput.Icon icon="currency-eur" />}
        />
        <Button mode="contained-tonal" icon="tag-outline">
          Mostrar ofertas
        </Button>
      </ScrollView>
      <FAB
        icon="plus"
        label="Nuevo"
        color={c.primary}
        style={{
          position: 'absolute',
          right: 16,
          bottom: 16,
          backgroundColor: c.onPrimary,
        }}
      />
    </View>
  )
}
