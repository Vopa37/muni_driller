import { fetchDatasetUserQuizzes } from '@/api/datasets'
import { createNewQuizAttempt } from '@/api/quizzes'
import { useSelector } from 'react-redux'
import { useQuery, useMutation } from '@tanstack/react-query'
import type { RootState } from '@/stores/store'
import { Button } from '@chakra-ui/react'
import { useNavigate } from '@tanstack/react-router'
import DatasetQuizAttemptItem from './DatasetQuizAttemptItem'
import { DialogButton } from '../GenericDialog'

const DatasetDetail = ({ id, name }: { id: string; name: string }) => {
  const navigate = useNavigate()
  const userId = useSelector((state: RootState) => state.user.id)

  const { data, error, isLoading } = useQuery({
    queryKey: ['datasetQuiz', id, userId],
    queryFn: () => {
      if (!userId) throw new Error('User ID is null')
      return fetchDatasetUserQuizzes(id, userId)
    },
  })

  const { mutate } = useMutation({
    mutationFn: () => {
      if (!userId) throw new Error('User ID is null')
      if (!id) throw new Error('Dataset ID is null')
      return createNewQuizAttempt(id, userId)
    },
    onSuccess: (data) => {
      console.log('New quiz attempt created:', data)
      navigate({ to: `/quiz/${data.id}` })
    },
    onError: (error) => {
      console.error('Error creating quiz attempt:', error)
    },
  })

  return (
    <>
      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {(error as Error).message}</p>}
      {data?.map(({ id, status }) => (
        <DatasetQuizAttemptItem
          id={id}
          status={status}
          questionsAnswered={10}
          questionsTotal={20}
          createdAt={new Date().toISOString()}
        />
      ))}
      <DialogButton
        mt={4}
        onClick={() => {
          mutate()
        }}
        width="100%"
      >
        Start new quiz attempt
      </DialogButton>
    </>
  )
}

export default DatasetDetail
