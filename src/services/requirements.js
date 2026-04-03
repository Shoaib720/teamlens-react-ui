export const BASE_URL = 'http://localhost:3000/api/v1/requirements'

export const getRequirements = async () => {
  const response = await fetch(`${BASE_URL}`)
  const data = await response.json()
  return data
}

export const addRequirement = async (requirementData) => {
  const response = await fetch(`${BASE_URL}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requirementData)
  })
  return response.json()
}

export const updateRequirement = async (id, requirementData) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requirementData)
  })
  return response.json()
}