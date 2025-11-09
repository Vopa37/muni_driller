import AuthDialog from './AuthDialog'

import { useCookies } from 'react-cookie'

const AuthProvider = ({ children }: React.PropsWithChildren) => {
  const [cookies] = useCookies(['AUTH_TOKEN'])

  const token = cookies['AUTH_TOKEN']

  return (
    <>
      {children}
      {!!token || <AuthDialog />}
    </>
  )
}

export default AuthProvider
