import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type UserState = {
  username: string | null
  email: string | null
  id: string | null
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
