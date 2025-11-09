import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/quiz/$attemptId')({
  component: QuizAttemptPage,
})

function QuizAttemptPage() {
  const { attemptId } = Route.useParams()
  return <div>Quiz Attempt Page {attemptId}</div>
}
