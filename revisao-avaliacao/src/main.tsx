import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import App from './App.tsx'
import { store } from './app/store'
import { addHabit, filterHabits } from './features/habits/habitSlice'
import { addUser, removeUser } from './features/users/userSlice'
import './index.css'

window.store = store
window.addUser = addUser
window.removeUser = removeUser
window.addHabit = addHabit
window.filterHabits = filterHabits

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
