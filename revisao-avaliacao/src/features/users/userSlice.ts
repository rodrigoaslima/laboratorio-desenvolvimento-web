import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'

export type User = {
  id: string
  name: string
  email: string
  role: string
}

type UsersState = {
  users: User[]
}

const initialState: UsersState = {
  users: [],
}

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser: (state, action: PayloadAction<User>) => {
      state.users.unshift(action.payload)
    },
    removeUser: (state, action: PayloadAction<string>) => {
      state.users = state.users.filter((user) => user.id !== action.payload)
    },
  },
})

export const { addUser, removeUser } = userSlice.actions

export const selectUsers = (state: RootState) => state.users.users

export default userSlice.reducer
