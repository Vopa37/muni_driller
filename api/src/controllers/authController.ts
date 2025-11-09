import type { Request, Response } from 'express'
import authService from '../services/authService.ts'
import { generateToken } from '../utils/jwt.ts'

const signUp = async (req: Request, res: Response) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    throw new Error('Name, email and password are required')
  }

  const user = await authService.signUp(name, email, password)

  const token = generateToken({ id: user.id })

  res
    .header('Authorization', `Bearer ${token}`)
    .status(201)
    .json({ name: user.name, email: user.email })
}

const signIn = async (req: Request, res: Response) => {
  const { username, password } = req.body

  if (!username || !password) {
    throw new Error('Username and password are required')
  }

  const user = await authService.signIn(username, password)
  if (!user) {
    throw new Error('User with this username does not exist')
  }

  const token = generateToken({ id: user.id, name: user.name })

  res
    .header('Authorization', `Bearer ${token}`)
    .status(200)
    .json({ name: user.name, email: user.email })
}

export default {
  signUp,
  signIn,
}
