import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Index,
})

import styled from 'styled-components'
import { useQuery } from '@tanstack/react-query'
import { fetchDatasets } from '../api/datasets.ts'
import DatasetListItem from '@/components/datasets/DatasetListItem.tsx'

const Container = styled.div`
  min-height: 100vh;
  background-color: #f9fafb;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3rem 1rem;
`

const Content = styled.div`
  width: 100%;
  max-width: 800px;
  background-color: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  padding: 2rem;
`

const Title = styled.h1`
  font-size: 2rem;
  color: #333;
`

const DatasetList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

function Index() {
  const { data, error, isLoading } = useQuery({
    queryKey: ['datasets'],
    queryFn: fetchDatasets,
  })

  return (
    <Container>
      {isLoading ? (
        <Title>Loading...</Title>
      ) : error ? (
        <Title>Error loading datasets</Title>
      ) : (
        <Content>
          <Title>Available quizzes</Title>
          <DatasetList>
            {data?.map((dataset, index) => (
              <DatasetListItem
                key={index}
                id={dataset.id}
                name={dataset.name}
                isPublic={dataset.public}
                questions={dataset.questions}
              />
            ))}
          </DatasetList>
        </Content>
      )}
    </Container>
  )
}
