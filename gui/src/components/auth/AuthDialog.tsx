import GenericDialog from '../GenericDialog'
import SignInForm from './SignInForm'

const AuthDialog = () => {
  return (
    <GenericDialog
      open={true}
      onOpenChange={() => {}}
      title="Sign In"
      showFooter={false}
      showCloseButton={false}
    >
      {<SignInForm />}
    </GenericDialog>
  )
}

export default AuthDialog
