import { CURSOS } from '../model/model'
export function getCurso(id: string) {
  const curso = CURSOS.find((c) => c.id === id)
  if (!curso) throw new Error('Curso no encontrado')
  return curso
}
