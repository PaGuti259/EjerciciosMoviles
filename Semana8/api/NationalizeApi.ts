import axios from 'axios'
import { Paises } from '../model/Pais'
export async function consultarApiNationalize(nombre: string): Promise<Paises> {
  const { data } = await axios.get<{
    country: { country_id: string; probability: number }[]
  }>('https://api.nationalize.io/', { params: { name: nombre } })
  return data.country.map((p) => ({
    id: p.country_id,
    nombre: '',
    probabilidad: p.probability,
  }))
}
