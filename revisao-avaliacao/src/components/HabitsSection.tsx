import type { FormEvent } from 'react'
import type { Habit } from '../features/habits/habitSlice'

type HabitsSectionProps = {
  activeCategory: string
  categories: string[]
  habitCategory: string
  habitName: string
  habits: Habit[]
  totalHabits: number
  onFilterChange: (category: string) => void
  onHabitCategoryChange: (value: string) => void
  onHabitNameChange: (value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function HabitsSection({
  activeCategory,
  categories,
  habitCategory,
  habitName,
  habits,
  totalHabits,
  onFilterChange,
  onHabitCategoryChange,
  onHabitNameChange,
  onSubmit,
}: HabitsSectionProps) {
  return (
    <article className="panel">
      <div className="panel-head">
        <div className="panel-copy">
          <span className="section-kicker">Rotina</span>
          <h2>Habitos monitorados</h2>
          <p>
            Cadastre atividades recorrentes, organize por categoria e acompanhe
            a consistencia de cada uma.
          </p>
        </div>
      </div>

      <form className="form-grid" onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="habit-name">Nome do habito</label>
          <input
            id="habit-name"
            onChange={(event) => onHabitNameChange(event.target.value)}
            placeholder="Ex: Revisar Redux por 20 minutos"
            value={habitName}
          />
        </div>

        <div className="field">
          <label htmlFor="habit-category">Categoria</label>
          <input
            id="habit-category"
            onChange={(event) => onHabitCategoryChange(event.target.value)}
            placeholder="Ex: Estudo"
            value={habitCategory}
          />
        </div>

        <div className="form-actions">
          <button className="primary-button" type="submit">
            Salvar habito
          </button>
        </div>
      </form>

      <div className="filter-box">
        <span>Filtro ativo</span>
        <select
          onChange={(event) => onFilterChange(event.target.value)}
          value={activeCategory}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <ul className="list">
        {habits.length > 0 ? (
          habits.map((habit) => (
            <li className="list-item" key={habit.id}>
              <div className="list-main">
                <strong>{habit.name}</strong>
                <small>Categoria: {habit.category}</small>
              </div>

              <div className="list-meta">
                <span className="pill">{habit.streak} dias</span>
                <span
                  className={`pill ${habit.streak >= 5 ? 'pill-success' : ''}`}
                >
                  {habit.streak >= 5 ? 'Ritmo forte' : 'Construindo consistencia'}
                </span>
              </div>
            </li>
          ))
        ) : (
          <li className="empty-state">
            {totalHabits > 0
              ? 'Nenhum habito encontrado para esse filtro.'
              : 'Cadastre o primeiro habito para comecar o acompanhamento.'}
          </li>
        )}
      </ul>
    </article>
  )
}
