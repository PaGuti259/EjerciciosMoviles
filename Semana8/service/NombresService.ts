import { consultarApiNationalize } from '../api/NationalizeApi'
import { consultarNombrePais } from '../api/WorldbankApi'
import { getNombreCache, ponerNombreCache } from '../cache/NombresCache'
export async function obtenerProbabilidades(nombre: string) {
  nombre = nombre.trim()
  if (!nombre) throw new Error('El nombre está vacío')
  try {
    return await getNombreCache(nombre)
  } catch {
    const paises = await consultarApiNationalize(nombre)
    for (const pais of paises) pais.nombre = await consultarNombrePais(pais.id)
    await ponerNombreCache(nombre, paises)
    return paises
  }
}
