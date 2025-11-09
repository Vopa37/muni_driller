import { PrismaClient, QuizStatus } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // 1️⃣ User
  const user = await prisma.user.upsert({
    where: { id: '71c6f0ae-b7b9-4cf4-b89d-5b783a689c30' },
    update: {},
    create: {
      id: '71c6f0ae-b7b9-4cf4-b89d-5b783a689c30',
      name: 'testuser',
      email: 'test@example.com',
      password:
        '$argon2id$v=19$m=65536,t=3,p=4$L6SxZeoaFDFoXCAu5Cs9cQ$sCXLmqemOAduhiTwcKwunqJIEyABtfRJ3bPyHC0IACE',
    },
  })

  // 2️⃣ Dataset s otázkami a odpověďmi
  const dataset = await prisma.dataset.upsert({
    where: { id: 'd290f1ee-6c54-4b01-90e6-d701748f0851' },
    update: {},
    create: {
      id: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
      name: 'Dataset number 1',
      public: true,
      creatorId: user.id,
      questions: {
        create: [
          {
            id: '1a2b3c4d-5e6f-4789-abcd-1234567890ab',
            text: 'What is the capital of France?',
            answers: {
              create: [
                {
                  id: '1a2b3c4d-5e6f-4789-abcd-1234567890ac',
                  text: 'Paris',
                  isCorrect: true,
                },
                {
                  id: '1a2b3c4d-5e6f-4789-abcd-1234567890ad',
                  text: 'London',
                  isCorrect: false,
                },
                {
                  id: '1a2b3c4d-5e6f-4789-abcd-1234567890ae',
                  text: 'Berlin',
                  isCorrect: false,
                },
                {
                  id: '1a2b3c4d-5e6f-4789-abcd-1234567890af',
                  text: 'Madrid',
                  isCorrect: false,
                },
              ],
            },
          },
          {
            id: '1a2b3c4d-5e6f-4789-abcd-1234567890b0',
            text: 'What is 2 + 2?',
            answers: {
              create: [
                {
                  id: '1a2b3c4d-5e6f-4789-abcd-1234567890b1',
                  text: '3',
                  isCorrect: false,
                },
                {
                  id: '1a2b3c4d-5e6f-4789-abcd-1234567890b2',
                  text: '4',
                  isCorrect: true,
                },
                {
                  id: '1a2b3c4d-5e6f-4789-abcd-1234567890b3',
                  text: '5',
                  isCorrect: false,
                },
                {
                  id: '1a2b3c4d-5e6f-4789-abcd-1234567890b4',
                  text: '22',
                  isCorrect: false,
                },
              ],
            },
          },
        ],
      },
    },
    include: { creator: true },
  })

  // 3️⃣ QuizAttempt (pokus uživatele o vyřešení datasetu)
  const quizAttempt = await prisma.quizAttempt.upsert({
    where: { id: 'f0e1d2c3-b4a5-6789-abcd-abcdef123456' },
    update: {},
    create: {
      id: 'f0e1d2c3-b4a5-6789-abcd-abcdef123456',
      userId: user.id,
      datasetId: dataset.id,
      status: QuizStatus.IN_PROGRESS,
    },
  })

  // 4️⃣ Otázky v rámci tohoto pokusu
  await prisma.quizAttemptRound.createMany({
    data: [
      {
        id: '2b2b3c4d-5e6f-4789-abcd-1234567890c1',
        attemptId: quizAttempt.id,
        questionId: '1a2b3c4d-5e6f-4789-abcd-1234567890ab',
        userAnswerId: '1a2b3c4d-5e6f-4789-abcd-1234567890ac',
        isCorrect: true,
      },
      {
        id: '2b2b3c4d-5e6f-4789-abcd-1234567890c2',
        attemptId: quizAttempt.id,
        questionId: '1a2b3c4d-5e6f-4789-abcd-1234567890b0',
        userAnswerId: '1a2b3c4d-5e6f-4789-abcd-1234567890b2',
        isCorrect: true,
      },
    ],
    skipDuplicates: true,
  })

  console.log('✅ Seed data inserted safely with upsert')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
