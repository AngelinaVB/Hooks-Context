import { useState } from 'react'
import List from './components/List'
import Details from './components/Details'

function App() {
  const [selectedUser, setSelectedUser] = useState(null)

  const userInfo = selectedUser ? { id: selectedUser.id, name: selectedUser.name } : null

  const handleUserSelect = (user) => {
    setSelectedUser(user)
  }

return (
    <div className="app">
      <List selectedUser={selectedUser} onUserSelect={handleUserSelect} />
      <Details info={userInfo} />
    </div>
  )
}

export default App