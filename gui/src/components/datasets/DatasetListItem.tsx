import type { Question, QuizAttempt } from '@/api/datasets'
import styled from 'styled-components'
import { useState } from 'react'
import DatasetDetail from './DatasetDetail'
import GenericDialog from '../GenericDialog'
import { useMutation } from '@tanstack/react-query'
import { createNewQuizAttempt } from '@/api/quizzes'
import { redirect } from '@tanstack/react-router'

const DatasetCard = styled.div`
  background-color: #f4f8fb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.2s ease-in-out;

  &:hover {
    background-color: #e8f5ff;
    transform: translateY(-2px);
    cursor: pointer;
  }
`

const DatasetInfo = styled.div`
  display: flex;
  flex-direction: column;
`

const DatasetName = styled.span`
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
`

const DatasetVisibility = styled.span<{ $public?: boolean }>`
  font-size: 0.9rem;
  color: ${(props) => (props.$public ? '#27ae60' : '#eb5757')};
`

const DatasetStats = styled.div`
  font-weight: 500;
  color: #555;
`

const DatasetListItem = ({
  id,
  name,
  isPublic,
  questions,
}: {
  id?: string
  name: string
  isPublic: boolean
  questions: Question[]
}) => {
  const [dialogOpen, setDialogOpen] = useState(false)

  const { mutate, isPending, error, data } = useMutation({
    mutationFn: ({
      userId,
      datasetId,
    }: {
      userId: string
      datasetId: string
    }) => createNewQuizAttempt(userId, datasetId),
    onSuccess: (data: QuizAttempt) => {
      console.log(data)
      redirect(`/quiz/attempt/${data.id}`)
    },
  })
  return (
    <>
      {' '}
      <DatasetCard
        onClick={() => {
          setDialogOpen(true)
        }}
      >
        <DatasetInfo>
          <DatasetName>{name}</DatasetName>
          <DatasetVisibility $public={isPublic}>
            {isPublic ? 'Public' : 'Private'}
          </DatasetVisibility>
        </DatasetInfo>
        <DatasetStats>{questions.length} Questions</DatasetStats>
      </DatasetCard>
      <GenericDialog
        open={dialogOpen}
        onOpenChange={() => {
          setDialogOpen(false)
        }}
      >
        {id && <DatasetDetail id={id} name={name} />}
      </GenericDialog>
    </>
  )
}

export default DatasetListItem
