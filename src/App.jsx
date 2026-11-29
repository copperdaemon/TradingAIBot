import { useState } from 'react'
import Login from './Login'
import Layout from './Layout'
import Settings from './Settings'
import Dashboard from './Dashboard'
function App() {
  const [page, setPage] = useState('login')

  if (page === 'login') {
    return <Login onLogin={() => setPage('settings')} />
  }

  return (
    <Layout page={page} onNavigate={setPage} onLogout={() => setPage('login')}>
      <div className={page === 'settings' ? '' : 'hidden'}>
        <Settings />
      </div>
      <div className={page === 'dashboard' ? '' : 'hidden'}>
        <Dashboard />
      </div>
    </Layout>
  )
}

export default App