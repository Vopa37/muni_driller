import type { Request, Response } from 'express'
import quizService from '../services/quizService.ts'

const createQuizAttempt = async (req: Request, res: Response) => {
  const { datasetId, userId } = req.body

  try {
    const attempt = await quizService.createQuizAttempt(
      datasetId,
      userId as string
    )
    res.status(201).json(attempt)
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
}

export default {
  createQuizAttempt,
}
