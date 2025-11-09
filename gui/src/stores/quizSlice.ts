import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type QuizSlice = {
  datasetId: string | null
  datasetName: string | null
  quizId: string | null
  score: number | null
  totalQuestions: number | null
  currentQuestion
}

const initialState: UserState = {
  username: null,
  email: null,
  id: null,
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (_state, action: PayloadAction<UserState>) => {
      return action.payload
    },
  },
})

export const { setUser } = userSlice.actions
export default userSlice.reducer
