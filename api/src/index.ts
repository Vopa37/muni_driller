import dotenv from 'dotenv'
import datasetRoutes from './routes/datasetRoutes.ts'
import authRoutes from './routes/authRoutes.ts'
import quizRoutes from './routes/quizRoutes.ts'
import { errorHandler } from './middleware.ts'
import cors from 'cors'
import meController from './controllers/meController.ts'

dotenv.config()

import express from 'express'
const app = express()
app.use(express.json())
app.use(
  cors({
    origin: 'http://localhost:8080',
    credentials: true,
    exposedHeaders: ['Authorization'],
  })
)
const PORT = 3000

app.use('/auth', authRoutes)
app.use('/datasets', datasetRoutes)
app.use('/quiz', quizRoutes)
app.get('/me', meController.me)

app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`Server běží na http://localhost:${PORT}`)
})
