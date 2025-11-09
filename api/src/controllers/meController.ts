import type { Request, Response } from 'express'
import { verifyToken } from '../utils/jwt.ts'
import userService from '../services/userService.ts'

const me = async (req: Request, res: Response) => {
  const token = req.headers.authorization?.split(' ')[1]

  if (!token) {
    throw new Error('Authorization header required')
  }

  const tokenData = verifyToken(token as string) as { id: string }

  const user = await userService.getUserById(tokenData.id)

  res.json(user)
}

export default {
  me,
}
