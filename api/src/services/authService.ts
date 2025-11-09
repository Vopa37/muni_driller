import { PrismaClient } from '@prisma/client'
import argon2 from 'argon2'
const prisma = new PrismaClient()

const signIn = async (name: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { name } })
  if (!user) {
    throw new Error('User not found')
  }
  const isValid = await argon2.verify(user.password, password)
  if (!isValid) {
    throw new Error('Invalid password')
  }
  return user
}

const signUp = async (name: string, email: string, password: string) => {
  if (await prisma.user.findFirst({ where: { name } })) {
    throw new Error(`User with name ${name} already exists`)
  }

  if (await prisma.user.findFirst({ where: { email } })) {
    throw new Error(`User with email ${email} already exists`)
  }

  const hashedPassword = await argon2.hash(password)

  try {
    console.log('Creating user:', name, email, hashedPassword)
    return await prisma.user.create({
      data: { name, password: hashedPassword, email },
    })
  } catch (error) {
    console.log(error)
    throw new Error('Error creating user')
  }
}

export default {
  signIn,
  signUp,
}
