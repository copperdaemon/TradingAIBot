import { useState } from 'react'
import Login from './Login'

function App() {
  const [loggedIn, setLoggedIn] = useState(false)

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="pt-10 text-center text-3xl font-bold text-gray-800">
        Logged in
      </h1>
    </div>
  )
}

export default App