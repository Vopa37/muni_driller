import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Cookies } from 'react-cookie'
import { useSelector } from 'react-redux'
import { type RootState } from '@/stores/store'
import { axiosClient } from '@/api/axiosClient'
import { useEffect } from 'react'
import { setUser } from '@/stores/userSlice'
import { useDispatch } from 'react-redux'

const RootLayout = () => {
  const user = useSelector((state: RootState) => state.user)
  const cookies = new Cookies()
  const dispatch = useDispatch()
  useEffect(() => {
    const getIdentity = async () => {
      if (!user.username || !user.email || !user.id) {
        const token = cookies.get('AUTH_TOKEN')

        if (token) {
          const response = await axiosClient.get('/me', {
            headers: {
              Authorization: token,
            },
          })
          dispatch(setUser(response.data))
        }
      }
    }
    getIdentity()
  }, [])

  return (
    <>
      <Outlet />
      <TanStackRouterDevtools />
    </>
  )
}

export const Route = createRootRoute({ component: RootLayout })
