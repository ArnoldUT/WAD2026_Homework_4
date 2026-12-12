
import api from './axios'

export async function authenticated() {
  try {
    const response = await api.get('/auth')

    return response.data.authenticated

  } catch (error) {
    return false
  }
}
