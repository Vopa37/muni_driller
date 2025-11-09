import Cookies from 'universal-cookie'
import { axiosClient } from '@/api/axiosClient'
const cookies = new Cookies()

export const signInAction = async (username: string, password: string) => {
  const response = await axiosClient.post(
    '/auth/signin',
    {
      username,
      password,
    },
    { withCredentials: true }
  )

  if (response.data.error) {
    return response.data.error
  }

  const token = response.headers['authorization']

  if (token) {
    cookies.set('AUTH_TOKEN', token)
  }

  return response.data
}
