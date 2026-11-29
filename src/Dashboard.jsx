import { useState } from 'react'

const DAILY_LIMIT = 1000

const trades = [
  { time: '09:20', stock: 'RELIANCE', side: 'BUY', qty: 4, price: 1250, pl: null },
  { time: '10:05', stock: 'TCS', side: 'BUY', qty: 1, price: 4100, pl: null },
  { time: '10:40', stock: 'RELIANCE', side: 'SELL', qty: 4, price: 1300, pl: 200 },
  { time: '11:15', stock: 'INFY', side: 'BUY', qty: 5, price: 1560, pl: null },
  { time: '11:50', stock: 'HDFCBANK', side: 'BUY', qty: 6, price: 1680, pl: null },
  { time: '12:30', stock: 'TCS', side: 'SELL', qty: 1, price: 4350, pl: 250 },
  { time: '13:10', stock: 'INFY', side: 'SELL', qty: 5, price: 1660, pl: 500 },
  { time: '13:45', stock: 'SBIN', side: 'BUY', qty: 10, price: 820, pl: null },
  { time: '14:20', stock: 'HDFCBANK', side: 'SELL', qty: 6, price: 1795, pl: 690 },
  { time: '14:55', stock: 'SBIN', side: 'SELL', qty: 10, price: 780, pl: -400 },
]

const inr = (n) => n.toLocaleString('en-IN')
const signed = (n) => `${n >= 0 ? '+' : '-'}₹${inr(Math.abs(n))}`

const cardClass = 'rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur'

function Dashboard() {
  const [running, setRunning] = useState(true)

  const totalProfit = trades.reduce((sum, t) => sum + (t.pl ?? 0), 0)
  const lossUsed = trades.reduce((sum, t) => sum + (t.pl < 0 ? -t.pl : 0), 0)
  const lossPct = Math.min(100, (lossUsed / DAILY_LIMIT) * 100)
  const recent = [...trades].reverse()

  return (
    <div>
      <h1 className="text-3xl font-extrabold">Dashboard</h1>
      <p className="mb-8 mt-2 text-[#9DB8DD]">See what the bot did today.</p>

      <section className={`${cardClass} mb-6 flex flex-wrap items-center justify-between gap-4`}>
        <div className="flex items-center gap-4">
          <span className="text-sm text-[#9DB8DD]">Bot status</span>
          <span
            className={`flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${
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

        {running ? (
          <button
            type="button"
            onClick={() => setRunning(false)}
            className="rounded-lg border border-[#FCA5A5]/60 px-6 py-3 font-bold text-[#FCA5A5] hover:bg-[#FCA5A5]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCA5A5]"
          >
            Stop bot
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setRunning(true)}
            style={{
              background: 'linear-gradient(90deg, #0EA5E9 0%, #38BDF8 50%, #7DD3FC 100%)',
            }}
            className="rounded-lg px-6 py-3 font-bold text-[#07173A] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          >
            Start bot
          </button>
        )}
      </section>

      <div className="mb-6 grid gap-6 md:grid-cols-3">
        <section className={cardClass}>
          <p className="text-sm text-[#9DB8DD]">Today's profit</p>
          <p className="mt-2 text-3xl font-extrabold text-white">{signed(totalProfit)}</p>
        </section>

        <section className={cardClass}>
          <p className="text-sm text-[#9DB8DD]">Trades today</p>
          <p className="mt-2 text-3xl font-extrabold text-white">{trades.length}</p>
        </section>

        <section className={cardClass}>
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#9DB8DD]">Daily loss limit</p>
            <p className="text-sm font-semibold text-[#C3D8F2]">
              ₹{inr(lossUsed)} of ₹{inr(DAILY_LIMIT)}
            </p>
          </div>
          <div className="mt-5 h-2 rounded-full bg-white/10">
            <div
              className="h-2 rounded-full"
              style={{
                width: `${lossPct}%`,
                background: 'linear-gradient(90deg, #0EA5E9, #7DD3FC)',
              }}
            />
          </div>
        </section>
      </div>

      <section className={cardClass}>
        <h2 className="mb-4 text-lg font-bold">Recent trades</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-[#9DB8DD]">
                <th scope="col" className="py-3 pr-4 font-semibold">Time</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Stock</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Action</th>
                <th scope="col" className="py-3 pr-4 text-right font-semibold">Qty</th>
                <th scope="col" className="py-3 pr-4 text-right font-semibold">Price</th>
                <th scope="col" className="py-3 text-right font-semibold">Profit / Loss</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((t) => (
                <tr key={`${t.time}-${t.stock}-${t.side}`} className="border-b border-white/5 last:border-0">
                  <td className="py-3 pr-4 text-[#C3D8F2]">{t.time}</td>
                  <td className="py-3 pr-4 font-semibold text-white">{t.stock}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        t.side === 'BUY'
                          ? 'bg-[#38BDF8]/15 text-[#7DD3FC]'
                          : 'bg-white/10 text-[#C3D8F2]'
                      }`}
                    >
                      {t.side}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-right text-[#C3D8F2]">{t.qty}</td>
                  <td className="py-3 pr-4 text-right text-[#C3D8F2]">₹{inr(t.price)}</td>
                  <td
                    className={`py-3 text-right font-semibold ${
                      t.pl === null
                        ? 'text-[#9DB8DD]'
                        : t.pl >= 0
                          ? 'text-[#7DD3FC]'
                          : 'text-[#FCA5A5]'
                    }`}
                  >
                    {t.pl === null ? '-' : signed(t.pl)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default Dashboard