import { Curso, Calificaciones } from '../model/model'
export function inicializarCalificaciones(curso: Curso): Calificaciones {
  return curso.asignaturas.map((asignatura) => ({ asignatura, nota: 0 }))
}
export function subirNota(lista: Calificaciones, nombre: string) {
  return lista.map((c) =>
    c.asignatura === nombre ? { ...c, nota: Math.min(10, c.nota + 1) } : c,
  )
}
export function bajarNota(lista: Calificaciones, nombre: string) {
  return lista.map((c) =>
    c.asignatura === nombre ? { ...c, nota: Math.max(0, c.nota - 1) } : c,
  )
}
export function añadirAsignatura(lista: Calificaciones, asignatura: string) {
  return lista.some((c) => c.asignatura === asignatura)
    ? lista
    : [...lista, { asignatura, nota: 0 }]
}
export function borrarAsignatura(lista: Calificaciones, nombre: string) {
  return lista.filter((c) => c.asignatura !== nombre)
}
export function calcularMedia(lista: Calificaciones) {
  return lista.length ? lista.reduce((s, c) => s + c.nota, 0) / lista.length : 0
}
