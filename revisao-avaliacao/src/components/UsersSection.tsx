import type { User } from '../features/users/userSlice'

type UsersSectionProps = {
  users: User[]
  onAddFakeUser: () => void
  onRemoveUser: (id: string) => void
}

export function UsersSection({
  users,
  onAddFakeUser,
  onRemoveUser,
}: UsersSectionProps) {
  return (
    <article className="panel">
      <div className="panel-head">
        <div className="panel-copy">
          <span className="section-kicker">Equipe</span>
          <h2>Pessoas do workspace</h2>
          <p>
            Esta area mostra quem participa do fluxo e permite adicionar ou
            remover perfis rapidamente.
          </p>
        </div>

        <div className="panel-action">
          <button className="primary-button" onClick={onAddFakeUser} type="button">
            Adicionar perfil
          </button>
        </div>
      </div>

      <ul className="list">
        {users.length > 0 ? (
          users.map((user) => (
            <li className="list-item" key={user.id}>
              <div className="list-main">
                <strong>{user.name}</strong>
                <span>{user.role}</span>
                <small>{user.email}</small>
              </div>

              <div className="list-meta">
                <span className="pill">{user.role}</span>
                <button
                  className="ghost-button"
                  onClick={() => onRemoveUser(user.id)}
                  type="button"
                >
                  Remover
                </button>
              </div>
            </li>
          ))
        ) : (
          <li className="empty-state">
            Adicione o primeiro perfil para preencher a equipe.
          </li>
        )}
      </ul>

      <div className="console-box">
        <p>Atalho util para testar a store no console do navegador:</p>
        <code>
          store.dispatch(addUser({'{'}
          id: crypto.randomUUID(), name: 'Maria', email: 'maria@faculdade.dev',
          role: 'Design'
          {'}'}))
        </code>
      </div>
    </article>
  )
}
