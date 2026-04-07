import { useState, type FormEvent } from 'react'
import './App.css'
import { useAppDispatch, useAppSelector } from './app/hooks'
import { HabitsSection } from './components/HabitsSection'
import { UsersSection } from './components/UsersSection'
import {
  addHabit,
  filterHabits,
  selectActiveCategory,
  selectHabitCategories,
  selectHabits,
  selectVisibleHabits,
} from './features/habits/habitSlice'
import { useUsers } from './hooks/useUsers'

const fakeUsers = [
  {
    name: 'Ana Clara',
    email: 'ana.clara@faculdade.dev',
    role: 'Front-end',
  },
  {
    name: 'Bruno Lima',
    email: 'bruno.lima@faculdade.dev',
    role: 'QA',
  },
  {
    name: 'Carla Souza',
    email: 'carla.souza@faculdade.dev',
    role: 'UX',
  },
  {
    name: 'Diego Martins',
    email: 'diego.martins@faculdade.dev',
    role: 'Back-end',
  },
]

function App() {
  const dispatch = useAppDispatch()
  const { getUsers, addUser, removeUser } = useUsers()
  const users = getUsers()
  const allHabits = useAppSelector(selectHabits)
  const visibleHabits = useAppSelector(selectVisibleHabits)
  const habitCategories = useAppSelector(selectHabitCategories)
  const activeCategory = useAppSelector(selectActiveCategory)
  const [habitName, setHabitName] = useState('')
  const [habitCategory, setHabitCategory] = useState('Estudo')

  const handleAddFakeUser = () => {
    const nextUser = fakeUsers[users.length % fakeUsers.length]

    addUser({
      id: crypto.randomUUID(),
      ...nextUser,
    })
  }

  const handleSubmitHabit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!habitName.trim() || !habitCategory.trim()) {
      return
    }

    dispatch(
      addHabit({
        id: crypto.randomUUID(),
        name: habitName.trim(),
        category: habitCategory.trim(),
        streak: Math.floor(Math.random() * 7) + 1,
      }),
    )

    setHabitName('')
    setHabitCategory('Estudo')
  }

  const handleFilterChange = (category: string) => {
    dispatch(filterHabits(category))
  }

  const completedHabits = allHabits.filter((habit) => habit.streak >= 5).length

  return (
    <main className="app-shell">
      <section className="hero-card">
        <div className="hero-copy">
          <p className="eyebrow">React + TypeScript + Vite + Redux Toolkit</p>
          <h1>PulseBoard para acompanhar equipe e rotina</h1>
          <p className="hero-text">
            Um painel simples para visualizar pessoas da equipe, registrar
            habitos importantes e filtrar o que precisa de atencao no dia.
          </p>
        </div>

        <div className="stats-grid">
          <article className="stat-card">
            <span className="stat-label">Equipe</span>
            <strong className="stat-value">{users.length}</strong>
            <p className="stat-text">Pessoas cadastradas e sincronizadas no estado global.</p>
          </article>

          <article className="stat-card">
            <span className="stat-label">Rotinas</span>
            <strong className="stat-value">{allHabits.length}</strong>
            <p className="stat-text">Atividades registradas com formulario e filtro por categoria.</p>
          </article>

          <article className="stat-card">
            <span className="stat-label">Constancia</span>
            <strong className="stat-value">{completedHabits}</strong>
            <p className="stat-text">Habitos com sequencia maior ou igual a 5 dias.</p>
          </article>
        </div>

        <div className="helper-note">
          <span className="helper-chip">Como funciona</span>
          <p>
            Usuarios e habitos ficam centralizados no Redux, entao qualquer
            alteracao ja atualiza o painel inteiro.
          </p>
        </div>
      </section>

      <section className="dashboard-grid">
        <UsersSection
          users={users}
          onAddFakeUser={handleAddFakeUser}
          onRemoveUser={removeUser}
        />

        <HabitsSection
          activeCategory={activeCategory}
          categories={habitCategories}
          habitCategory={habitCategory}
          habitName={habitName}
          habits={visibleHabits}
          totalHabits={allHabits.length}
          onFilterChange={handleFilterChange}
          onHabitCategoryChange={setHabitCategory}
          onHabitNameChange={setHabitName}
          onSubmit={handleSubmitHabit}
        />
      </section>
    </main>
  )
}

export default App
