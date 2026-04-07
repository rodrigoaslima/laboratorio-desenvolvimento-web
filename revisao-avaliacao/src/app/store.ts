import { configureStore } from '@reduxjs/toolkit'
import habitReducer from '../features/habits/habitSlice'
import userReducer from '../features/users/userSlice'

export const store = configureStore({
  reducer: {
    users: userReducer,
    habits: habitReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
