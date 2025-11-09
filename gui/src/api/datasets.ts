import { axiosClient } from './axiosClient'

export enum QuizStatus {
  IN_PROGRESS,
  COMPLETED,
  ABANDONED,
}

export type Dataset = {
  id: string
  name: string
  public: boolean
  creatorId: string
  questions: Array<Question>
}

export type Question = {
  id: string
  text: string
  answers: Array<Answer>
}

export type Answer = {
  id: string
  text: string
  isCorrect: boolean
}

export type QuizAttempt = {
  id: string
  rounds: QuizAttemptRound[]
  status: QuizStatus
}

export type QuizAttemptRound = {
  id: string
  question: QuizAttemptQuestion
  userAnswerId: string
  isCorrect: boolean
}

export type QuizAttemptQuestion = {
  id: string
  text: string
  answers: Answer[]
}

export const fetchDatasets = async (): Promise<Dataset[]> => {
  const { data } = await axiosClient.get('/datasets')
  return data
}

export const fetchDatasetUserQuizzes = async (
  datasetId: string,
  userId: string
): Promise<QuizAttempt[]> => {
  const { data } = await axiosClient.get(
    `/datasets/${datasetId}/quizzes`,
    userId ? { params: { userId } } : {}
  )
  return data
}
