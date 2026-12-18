import axios from 'axios'
import { Emisoras } from '../model/Types'
type Estacion = {
  stationuuid: string
  name: string
  favicon: string
  tags: string
  country: string
  countrycode: string
  language: string
  url_resolved: string
  url: string
}
export async function consultarEmisoras(nombre: string): Promise<Emisoras> {
  const ruta = '/json/stations/byname/' + encodeURIComponent(nombre)
  const { data } = await axios
    .get<Estacion[]>('http://162.55.180.156' + ruta, { timeout: 8000 })
    .catch(() =>
      axios.get<Estacion[]>('https://de1.api.radio-browser.info' + ruta),
    )
  return data.map((e) => ({
    id: e.stationuuid,
    nombre: e.name,
    icono: e.favicon || 'https://placehold.co/300x300/png?text=Sin+imagen',
    tags: e.tags.split(',').filter(Boolean).slice(0, 8),
    pais: e.country,
    codigoPais: e.countrycode,
    idioma: e.language,
    url: e.url_resolved || e.url,
  }))
}
