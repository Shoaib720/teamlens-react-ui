export const BASE_URL = 'http://localhost:3000/api/v1/members'

export const getMembers = async () => {
  const response = await fetch(`${BASE_URL}`)
  const data = await response.json()
  return data
}

export const addMember = async (memberData) => {
  const response = await fetch(`${BASE_URL}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(memberData)
  })
  return response.json()
}

export const updateMember = async (id, memberData) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(memberData)
  })
  return response.json()
}

export const deleteMember = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' }
  })
  return response.json()
}