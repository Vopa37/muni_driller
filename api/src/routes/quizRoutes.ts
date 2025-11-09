import { Router } from 'express'
import quizController from '../controllers/quizController.ts'

const router = Router()

router.post('/attempt', quizController.createQuizAttempt)

export default router
