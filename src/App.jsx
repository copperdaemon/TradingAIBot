import { useState } from 'react'
import Login from './Login'
import Layout from './Layout'
import Settings from './Settings'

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
      {page === 'dashboard' && (
        <div>
          <h1 className="text-3xl font-extrabold">Dashboard</h1>
          <p className="mt-2 text-[#9DB8DD]">Coming next.</p>
        </div>
      )}
    </Layout>
  )
}

export default App