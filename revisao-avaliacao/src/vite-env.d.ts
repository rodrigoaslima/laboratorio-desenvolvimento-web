/// <reference types="vite/client" />

type AppStore = typeof import('./app/store').store
type AddUser = typeof import('./features/users/userSlice').addUser
type RemoveUser = typeof import('./features/users/userSlice').removeUser
type AddHabit = typeof import('./features/habits/habitSlice').addHabit
type FilterHabits = typeof import('./features/habits/habitSlice').filterHabits

declare global {
  interface Window {
    store: AppStore
    addUser: AddUser
    removeUser: RemoveUser
    addHabit: AddHabit
    filterHabits: FilterHabits
  }
}

export {}
