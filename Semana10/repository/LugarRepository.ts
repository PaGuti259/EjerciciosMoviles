import axios from 'axios'
import Constants from 'expo-constants'
import { Lugar, LugarCompleto, DatosLugar } from '../model/Lugar'
const host = Constants.expoConfig?.hostUri?.split(':')[0] || 'localhost'
const url = 'http://' + host + ':3000/lugares'
export async function cargarLugares() {
  return (await axios.get<Lugar[]>(url)).data
}
export async function cargarLugarCompleto(id: string) {
  return (await axios.get<LugarCompleto>(url + '/' + id)).data
}
export async function crearLugar(datos: DatosLugar) {
  return (await axios.post<Lugar>(url, datos)).data
}
export async function actualizarLugar(id: string, datos: DatosLugar) {
  return (await axios.put<LugarCompleto>(url + '/' + id, datos)).data
}
export async function borrarLugar(id: string) {
  await axios.delete(url + '/' + id)
}
