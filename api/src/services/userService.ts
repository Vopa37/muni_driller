import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

const getUserById = async (id: string) => {
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) {
    throw new Error('User not found')
  }
  return {
    username: user.name,
    email: user.email,
    id: user.id,
  }
}

export default {
  getUserById,
}
