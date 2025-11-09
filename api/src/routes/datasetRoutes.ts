import { Router } from 'express'
import datasetController from '../controllers/datasetController.ts'

const router = Router()

router.get('/', datasetController.getAllDatasets)

router.post('/', datasetController.createDataset)

router.get('/:datasetId/quizzes', datasetController.getDatasetUserQuizzes)

export default router
