import { useState, useRef, useEffect, useCallback } from 'react'
import Robot3D from './Robot3D'

const START_PROFIT = 1240

function Login({ onLogin }) {
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [running, setRunning] = useState(reduceMotion)
  const [profit, setProfit] = useState(START_PROFIT)
  const [pop, setPop] = useState(false)
  const [anchor, setAnchor] = useState(null)
  const [finished, setFinished] = useState(false)

  const panelRef = useRef(null)
  const statusRef = useRef(null)
  const profitRef = useRef(null)

  useEffect(() => {
    function measure() {
      if (!panelRef.current || !statusRef.current || !profitRef.current) return
      const p = panelRef.current.getBoundingClientRect()
      const s = statusRef.current.getBoundingClientRect()
      const c = profitRef.current.getBoundingClientRect()
      if (p.width === 0) {
        setAnchor(null)
        return
      }
      setAnchor({
        right: c.right - p.left,
        statusBottom: s.bottom - p.top,
        profitBottom: c.bottom - p.top,
      })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const handleStatusTap = useCallback(() => {
    setRunning(true)
  }, [])

  const handleProfitTap = useCallback(() => {
    setProfit((p) => p + 150)
    setPop(true)
    setTimeout(() => setPop(false), 700)
  }, [])

  const handleDone = useCallback(() => {
    setFinished(true)
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    onLogin()
  }

  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div
        ref={panelRef}
        className="relative hidden flex-col items-center justify-between overflow-hidden p-12 text-white md:flex"
        style={{
          backgroundColor: '#07173A',
          backgroundImage:
            'radial-gradient(circle at 20% 15%, rgba(56,189,248,0.55), transparent 55%), radial-gradient(circle at 80% 55%, rgba(125,211,252,0.35), transparent 55%), radial-gradient(circle at 85% 100%, rgba(14,165,233,0.25), transparent 45%)',
        }}
      >
        <p className="w-full max-w-md text-xl font-extrabold">Limitly</p>

        <div className="w-full max-w-md">
          <div className="mb-10 flex flex-col gap-4">
            <div
              ref={statusRef}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur"
            >
              <span className="text-sm text-[#9DB8DD]">Bot status</span>
              <span
                className={`flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold transition-colors ${
                  running ? 'bg-[#38BDF8]/15 text-[#7DD3FC]' : 'bg-white/10 text-[#9DB8DD]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    running
                      ? 'animate-pulse bg-[#38BDF8] motion-reduce:animate-none'
                      : 'bg-[#9DB8DD]'
                  }`}
                />
                {running ? 'Running' : 'Stopped'}
              </span>
            </div>

            <div
              ref={profitRef}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur"
            >
              <div>
                <p className="text-sm text-[#9DB8DD]">Today's profit</p>
                <p
                  className={`mt-1 flex origin-left items-center gap-2 text-2xl font-extrabold text-white ${pop ? 'pop' : ''}`}
                >
                  +₹{profit.toLocaleString('en-IN')}
                  {pop && (
                    <span className="text-sm font-semibold text-[#7DD3FC]">+₹150</span>
                  )}
                </p>
              </div>
              <svg viewBox="0 0 100 40" className="h-10 w-24" aria-hidden="true">
                <defs>
                  <linearGradient id="spark" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#0EA5E9" />
                    <stop offset="1" stopColor="#BAE6FD" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 32 L15 28 L30 30 L45 18 L60 22 L75 10 L100 6"
                  fill="none"
                  stroke="url(#spark)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#9DB8DD]">Daily loss limit</span>
                <span className="text-sm font-semibold text-[#C3D8F2]">₹400 of ₹1,000</span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-white/10">
                <div
                  className="h-2 rounded-full"
                  style={{
                    width: '40%',
                    background: 'linear-gradient(90deg, #0EA5E9, #7DD3FC)',
                  }}
                />
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight">
            Set the limit earn without struggle
          </h2>
          <p className="mt-4 text-[#9DB8DD]">
            Choose when to sell, how much to spend, and stop the bot any time.
          </p>
        </div>

        <p className="w-full max-w-md text-sm text-[#9DB8DD]">Trades only your own account.</p>

        {anchor && !reduceMotion && !finished && (
          <div className="pointer-events-none absolute inset-0 z-20">
            <Robot3D
              anchor={anchor}
              onStatusTap={handleStatusTap}
              onProfitTap={handleProfitTap}
              onDone={handleDone}
            />
          </div>
        )}
      </div>

      <div className="flex items-center justify-center bg-[#0C2148] p-8">
        <form onSubmit={handleSubmit} className="w-full max-w-sm">
          <h1 className="text-3xl font-extrabold text-white">Log in</h1>
          <p className="mb-8 mt-2 text-[#9DB8DD]">
            Open your dashboard and manage your bot.
          </p>

          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-[#C3D8F2]">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-5 w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white outline-none focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/40"
          />

          <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-[#C3D8F2]">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mb-8 w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white outline-none focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/40"
          />

          <button
            type="submit"
            style={{
              background:
                'linear-gradient(90deg, #0EA5E9 0%, #38BDF8 50%, #7DD3FC 100%)',
            }}
            className="w-full rounded-lg py-3 font-bold text-[#07173A] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          >
            Log in
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login