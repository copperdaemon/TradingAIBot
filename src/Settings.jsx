import { useState } from 'react'

const inputClass =
  'w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white outline-none focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/40'

const cardClass =
  'rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur'

function Settings() {
  const [stocks, setStocks] = useState(['RELIANCE', 'TCS', 'INFY'])
  const [newStock, setNewStock] = useState('')
  const [amountPerTrade, setAmountPerTrade] = useState('5000')
  const [stopLoss, setStopLoss] = useState('5')
  const [dailyLossLimit, setDailyLossLimit] = useState('1000')
  const [alertEmail, setAlertEmail] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  function addStock() {
    const symbol = newStock.trim().toUpperCase()
    if (symbol && !stocks.includes(symbol)) {
      setStocks([...stocks, symbol])
    }
    setNewStock('')
  }

  function removeStock(symbol) {
    setStocks(stocks.filter((s) => s !== symbol))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (stocks.length === 0) {
      setError('Add at least one stock.')
      return
    }
    setError('')
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl">
      <h1 className="text-3xl font-extrabold">Settings</h1>
      <p className="mb-8 mt-2 text-[#9DB8DD]">
        Set your rules once. The bot trades only inside these limits.
      </p>

      <section className={`${cardClass} mb-6`}>
        <h2 className="text-lg font-bold">What to trade</h2>
        <p className="mb-4 mt-1 text-sm text-[#9DB8DD]">
          Type a stock name (like HDFCBANK) and press Add.
        </p>

        <div className="flex gap-3">
          <input
            type="text"
            value={newStock}
            onChange={(e) => setNewStock(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addStock()
              }
            }}
            placeholder="Stock name"
            aria-label="Stock name"
            className={inputClass}
          />
          <button
            type="button"
            onClick={addStock}
            className="rounded-lg border border-[#38BDF8]/50 px-5 font-semibold text-[#7DD3FC] hover:bg-[#38BDF8]/10"
          >
            Add
          </button>
        </div>

        <ul className="mt-4 flex flex-wrap gap-2">
          {stocks.map((s) => (
            <li
              key={s}
              className="flex items-center gap-2 rounded-full bg-[#38BDF8]/15 py-1 pl-4 pr-2 text-sm font-semibold text-[#7DD3FC]"
            >
              {s}
              <button
                type="button"
                onClick={() => removeStock(s)}
                aria-label={`Remove ${s}`}
                className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/10"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
        {error && (
          <p role="alert" className="mt-3 text-sm font-semibold text-[#FCA5A5]">
            {error}
          </p>
        )}
      </section>

      <section className={`${cardClass} mb-6`}>
        <h2 className="text-lg font-bold">How much to trade</h2>
        <label htmlFor="amount" className="mb-1.5 mt-4 block text-sm font-semibold text-[#C3D8F2]">
          Amount per trade
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9DB8DD]">₹</span>
          <input
            id="amount"
            type="number"
            min="1"
            required
            value={amountPerTrade}
            onChange={(e) => setAmountPerTrade(e.target.value)}
            className={`${inputClass} pl-9`}
          />
        </div>
        <p className="mt-2 text-sm text-[#9DB8DD]">The bot will not spend more than this on one trade.</p>
      </section>

      <section className={`${cardClass} mb-6`}>
        <h2 className="text-lg font-bold">Safety limits</h2>

        <label htmlFor="stoploss" className="mb-1.5 mt-4 block text-sm font-semibold text-[#C3D8F2]">
          Sell if a stock falls by
        </label>
        <div className="relative">
          <input
            id="stoploss"
            type="number"
            min="0.1"
            max="100"
            step="0.1"
            required
            value={stopLoss}
            onChange={(e) => setStopLoss(e.target.value)}
            className={`${inputClass} pr-10`}
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9DB8DD]">%</span>
        </div>
        <p className="mt-2 text-sm text-[#9DB8DD]">This is your stop-loss. The bot sells to stop a bigger loss.</p>

        <label htmlFor="dailyloss" className="mb-1.5 mt-6 block text-sm font-semibold text-[#C3D8F2]">
          Stop the bot for the day if total loss reaches
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9DB8DD]">₹</span>
          <input
            id="dailyloss"
            type="number"
            min="1"
            required
            value={dailyLossLimit}
            onChange={(e) => setDailyLossLimit(e.target.value)}
            className={`${inputClass} pl-9`}
          />
        </div>
      </section>

      <section className={`${cardClass} mb-8`}>
        <h2 className="text-lg font-bold">Alerts</h2>
        <label htmlFor="alertemail" className="mb-1.5 mt-4 block text-sm font-semibold text-[#C3D8F2]">
          Email for reports and alerts
        </label>
        <input
          id="alertemail"
          type="email"
          required
          value={alertEmail}
          onChange={(e) => setAlertEmail(e.target.value)}
          placeholder="you@example.com"
          className={inputClass}
        />
        <p className="mt-2 text-sm text-[#9DB8DD]">We email you if the bot stops or a big loss happens.</p>
      </section>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          style={{
            background: 'linear-gradient(90deg, #0EA5E9 0%, #38BDF8 50%, #7DD3FC 100%)',
          }}
          className="rounded-lg px-8 py-3 font-bold text-[#07173A] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
        >
          Save rules
        </button>
        <p role="status" className="text-sm font-semibold text-[#7DD3FC]">
          {saved ? 'Rules saved.' : ''}
        </p>
      </div>
    </form>
  )
}

export default Settings