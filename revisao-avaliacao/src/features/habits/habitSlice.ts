import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'

export type Habit = {
  id: string
  name: string
  category: string
  streak: number
}

type HabitsState = {
  habits: Habit[]
  activeCategory: string
}

const defaultHabitCategories = ['Todas', 'Estudo', 'Saúde', 'Trabalho', 'Casa']

const initialState: HabitsState = {
  habits: [],
  activeCategory: 'Todas',
}

const habitSlice = createSlice({
  name: 'habits',
  initialState,
  reducers: {
    addHabit: (state, action: PayloadAction<Habit>) => {
      state.habits.unshift(action.payload)
    },
    filterHabits: (state, action: PayloadAction<string>) => {
      state.activeCategory = action.payload
    },
  },
})

export const { addHabit, filterHabits } = habitSlice.actions

export const selectHabits = (state: RootState) => state.habits.habits

export const selectActiveCategory = (state: RootState) =>
  state.habits.activeCategory

export const selectVisibleHabits = (state: RootState) => {
  const { habits, activeCategory } = state.habits

  if (activeCategory === 'Todas') {
    return habits
  }

  return habits.filter((habit) => habit.category === activeCategory)
}

export const selectHabitCategories = (state: RootState) => {
  const categories = new Set(defaultHabitCategories)

  state.habits.habits.forEach((habit) => {
    categories.add(habit.category)
  })

  return Array.from(categories)
}

export default habitSlice.reducer
