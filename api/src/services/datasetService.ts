import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export const getAllDatasets = async () => {
  return prisma.dataset.findMany({
    include: {
      questions: {
        include: {
          answers: {
            select: { id: true, text: true },
          },
        },
      },
    },
  })
}

export const createDataset = async (
  name: string,
  creatorId: string,
  isPublic: boolean,
  questions: Array<{
    text: string
    answers: Array<{ text: string; isCorrect: boolean }>
  }>
) => {
  return prisma.dataset.create({
    data: {
      name,
      public: isPublic,
      creator: {
        connect: { id: creatorId },
      },
      questions: {
        create: questions.map((q) => ({
          text: q.text,
          answers: {
            create: q.answers,
          },
        })),
      },
    },
    include: {
      questions: {
        include: { answers: true },
      },
    },
  })
}

export const getDatasetUserQuizzes = async (
  datasetId: string,
  userId?: string
) => {
  return prisma.quizAttempt.findMany({
    where: {
      datasetId: datasetId,
      userId: userId,
    },
    include: {
      rounds: {
        include: {
          question: {
            include: {
              answers: true,
            },
          },
        },
      },
    },
  })
}

export default {
  getAllDatasets,
  createDataset,
  getDatasetUserQuizzes,
}
