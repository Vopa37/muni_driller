import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

const createQuizAttempt = async (userId: string, datasetId: string) => {
  console.log(
    'Creating quiz attempt for user:',
    userId,
    'and dataset:',
    datasetId
  )
  return prisma.quizAttempt.create({
    data: {
      userId,
      datasetId,
      status: 'IN_PROGRESS',
    },
  })
}

export default {
  createQuizAttempt,
}
