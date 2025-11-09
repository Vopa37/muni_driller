import type { Request, Response } from 'express'
import datasetService from '../services/datasetService.ts'

interface CreateDatasetBody {
  name: string
  creatorId: string
  isPublic: boolean
  questions: any[]
}

const getAllDatasets = async (req: Request, res: Response) => {
  try {
    const datasets = await datasetService.getAllDatasets()
    res.status(200).json(datasets)
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
}

const createDataset = async (
  req: Request<{}, {}, CreateDatasetBody>,
  res: Response
) => {
  if (!req.body) {
    return res.status(400).json({ error: 'Request body is missing' })
  }

  const { name, creatorId, isPublic, questions } = req.body

  try {
    const dataset = await datasetService.createDataset(
      name,
      creatorId,
      isPublic,
      questions
    )
    res.status(201).json(dataset)
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
}

const getDatasetUserQuizzes = async (req: Request, res: Response) => {
  const { datasetId } = req.params
  const { userId } = req.query

  try {
    const quizzes = await datasetService.getDatasetUserQuizzes(
      datasetId,
      userId as string | undefined
    )
    res.status(200).json(quizzes)
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
}

export default {
  getAllDatasets,
  createDataset,
  getDatasetUserQuizzes,
}
