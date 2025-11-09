import { useForm, type SubmitHandler } from 'react-hook-form'
import { signInAction } from '@/api/auth'
import styled from 'styled-components'
import RHFInput from '../atoms/RHFInput'

type Inputs = {
  username: string
  password: string
}

const FormInput = styled.input`
  width: 100%;
  padding: 8px;
  margin: 8px 0;
  box-sizing: border-box;
  background-color: #f2f2f2;
  color: black;
`

const SignInForm = () => {
  const { register, handleSubmit } = useForm<Inputs>()

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    signInAction(data.username, data.password)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <RHFInput inputProps={register('username')} label="Username" />
      <RHFInput
        inputProps={{ ...register('password'), type: 'password' }}
        label="Password"
      />
      <FormInput type="submit" />
    </form>
  )
}

export default SignInForm
