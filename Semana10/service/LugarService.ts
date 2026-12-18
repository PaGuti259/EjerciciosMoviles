import * as repo from '../repository/LugarRepository'
import { DatosLugar } from '../model/Lugar'
export async function cargarLugares() {
  return repo.cargarLugares()
}
export async function cargarLugarCompleto(id: string) {
  return repo.cargarLugarCompleto(id)
}
export async function crearLugar(datos: DatosLugar) {
  if (!datos.nombre.trim()) throw new Error('El nombre no puede dejarse vacío')
  return repo.crearLugar(datos)
}
export async function actualizarLugar(id: string, datos: DatosLugar) {
  return repo.actualizarLugar(id, datos)
}
export async function borrarLugar(id: string) {
  await repo.borrarLugar(id)
}
