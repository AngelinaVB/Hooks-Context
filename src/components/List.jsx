import { useState, useEffect } from 'react'

const USERS_URL = 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/users.json'

const List = ({ selectedUser, onUserSelect }) => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(USERS_URL)
        
        if (!response.ok) {
          throw new Error('Не удалось загрузить список пользователей')
        }
        
        const data = await response.json()
        setUsers(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  const handleUserClick = (user) => {
    onUserSelect(user)
  }

  if (loading) {
    return (
      <div className="list-container">
        <h2 className="list-title">Пользователи</h2>
        <div className="loading">Загрузка списка...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="list-container">
        <h2 className="list-title">Пользователи</h2>
        <div className="error">Ошибка: {error}</div>
      </div>
    )
  }

  return (
    <div className="list-container">
      <h2 className="list-title">Пользователи</h2>
      <ul className="user-list">
        {users.map((user) => (
          <li
            key={user.id}
            className={`user-item ${selectedUser?.id === user.id ? 'active' : ''}`}
            onClick={() => handleUserClick(user)}
          >
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default List