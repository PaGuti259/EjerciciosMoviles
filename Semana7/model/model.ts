import datos from '../data/asignaturas.json'
export type Asignatura = string
export type Asignaturas = Asignatura[]
export type Curso = { id: string; nombre: string; asignaturas: Asignaturas }
export type Cursos = Curso[]
export type Calificacion = { asignatura: Asignatura; nota: number }
export type Calificaciones = Calificacion[]
export type Boletin = {
  nombre: string
  apellidos: string
  curso: string
  calificaciones: Calificaciones
}
export const CURSOS: Cursos = datos
