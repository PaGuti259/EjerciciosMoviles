import axios from 'axios'
export async function consultarNombrePais(codigo: string): Promise<string> {
  const { data } = await axios.get(
    'https://api.worldbank.org/v2/es/country/' + codigo + '?format=json',
  )
  return data[1][0].name
}
