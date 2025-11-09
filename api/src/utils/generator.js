import 'dotenv/config'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.dataset.create({
    data: {
      name: 'Sample Dataset',
      public: true,
      creator: {
        create: {
          name: 'sampleuser',
          email: 'sampleuser@example.com',
          password: 'securepassword',
        },
      },
      questions: {
        create: [
          {
            text: 'What is the capital of France?',
            answers: {
              create: [
                { text: 'Paris', isCorrect: true },
                { text: 'London', isCorrect: false },
                { text: 'Berlin', isCorrect: false },
              ],
            },
          },
          {
            text: 'What is 2 + 2?',
            answers: {
              create: [
                { text: '4', isCorrect: true },
                { text: '3', isCorrect: false },
                { text: '5', isCorrect: false },
              ],
            },
          },
          {
            text: 'What is 10 / 2?',
            answers: {
              create: [
                { text: '5', isCorrect: true },
                { text: '3', isCorrect: false },
                { text: '4', isCorrect: false },
              ],
            },
          },
        ],
      },
    },
  })
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect()
  })
