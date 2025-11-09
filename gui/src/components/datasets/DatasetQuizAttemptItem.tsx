import type { QuizStatus } from '@/api/datasets'
import { useNavigate } from '@tanstack/react-router'
import styled from 'styled-components'

const AttemptItemComponent = styled.div`
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 16px;
  margin: 8px 0;
  display: flex;
  flex-direction: column;
  &:hover {
    cursor: pointer;
  }
`

const DatasetQuizAttemptItem = ({
  id,
  status,
  questionsAnswered,
  questionsTotal,
  createdAt,
}: {
  id: string
  status: QuizStatus
  questionsAnswered: number
  questionsTotal: number
  createdAt: string
}) => {
  const navigate = useNavigate()

  const redirectToQuiz = (quizId: string) => {
    navigate({ to: `/quiz/${quizId}` })
  }

  return (
    <AttemptItemComponent onClick={() => redirectToQuiz(id)}>
      <p>Status: {status}</p>
      <p>
        Answered questions: {questionsAnswered} / {questionsTotal}
      </p>
      <p>Created At: {new Date(createdAt).toLocaleString()}</p>
    </AttemptItemComponent>
  )
}

export default DatasetQuizAttemptItem
