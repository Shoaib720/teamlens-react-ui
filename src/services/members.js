export const BASE_URL = 'http://localhost:5000/api'

export const getMembers = async () => {
  const response = await fetch(`${BASE_URL}/members`)
  const data = await response.json()
  return data
}