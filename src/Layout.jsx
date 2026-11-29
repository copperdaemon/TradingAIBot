function Layout({ page, onNavigate, onLogout, children }) {
  function navLink(key, label) {
    const active = page === key
    return (
      <button
        type="button"
        onClick={() => onNavigate(key)}
        aria-current={active ? 'page' : undefined}
        className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
          active ? 'bg-white/10 text-white' : 'text-[#9DB8DD] hover:text-white'
        }`}
      >
        {label}
      </button>
    )
  }

  return (
    <div
      className="min-h-screen text-white"
      style={{
        backgroundColor: '#07173A',
        backgroundImage:
          'radial-gradient(circle at 15% 0%, rgba(56,189,248,0.35), transparent 50%), radial-gradient(circle at 90% 40%, rgba(125,211,252,0.18), transparent 50%)',
      }}
    >
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <p className="text-xl font-extrabold">Limitly</p>
          <nav className="flex items-center gap-2">
            {navLink('settings', 'Settings')}
            {navLink('dashboard', 'Dashboard')}
            <button
              type="button"
              onClick={onLogout}
              className="ml-2 rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-[#C3D8F2] hover:bg-white/5"
            >
              Log out
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
    </div>
  )
}

export default Layout