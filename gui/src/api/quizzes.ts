import { axiosClient } from './axiosClient'

export const createNewQuizAttempt = async (
  userId: string,
  datasetId: string
) => {
  const response = await axiosClient.post('/quiz/attempt', {
    userId,
    datasetId,
  })
  return response.data
}
