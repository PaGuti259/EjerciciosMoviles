import { FlatList } from 'react-native'
import { NIVELES_IMC } from '../service/NivelImcService'
import VisorNivel from './VisorNivel'
export default function CajaImc({ idDestacado }: { idDestacado: number }) {
  return (
    <FlatList
      data={NIVELES_IMC}
      keyExtractor={(n) => String(n.id)}
      renderItem={({ item }) => (
        <VisorNivel nivel={item} seleccionado={item.id === idDestacado} />
      )}
    />
  )
}
