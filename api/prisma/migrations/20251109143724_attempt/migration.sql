/*
  Warnings:

  - You are about to drop the `QuizAttemptQuestion` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."QuizAttemptQuestion" DROP CONSTRAINT "QuizAttemptQuestion_attemptId_fkey";

-- DropForeignKey
ALTER TABLE "public"."QuizAttemptQuestion" DROP CONSTRAINT "QuizAttemptQuestion_questionId_fkey";

-- DropForeignKey
ALTER TABLE "public"."QuizAttemptQuestion" DROP CONSTRAINT "QuizAttemptQuestion_userAnswerId_fkey";

-- DropTable
DROP TABLE "public"."QuizAttemptQuestion";

-- CreateTable
CREATE TABLE "QuizAttemptRound" (
    "id" UUID NOT NULL,
    "attemptId" UUID NOT NULL,
    "questionId" UUID NOT NULL,
    "userAnswerId" UUID,
    "isCorrect" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "QuizAttemptRound_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "QuizAttemptRound" ADD CONSTRAINT "QuizAttemptRound_attemptId_fkey" FOREIGN KEY ("attemptId") REFERENCES "QuizAttempt"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QuizAttemptRound" ADD CONSTRAINT "QuizAttemptRound_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QuizAttemptRound" ADD CONSTRAINT "QuizAttemptRound_userAnswerId_fkey" FOREIGN KEY ("userAnswerId") REFERENCES "Answer"("id") ON DELETE SET NULL ON UPDATE CASCADE;
