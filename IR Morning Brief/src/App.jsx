import { useState, useRef } from 'react'
import { generateDemoData, SOURCE_STYLES } from './demoData'
import { buildEmailText, buildSlackText } from './copyUtils'

function SourceBadge({ type, label }) {
  const s = SOURCE_STYLES[type] || SOURCE_STYLES.press
  return (
    <span
      className={`inline-flex items-center text-[10px] font-semibold tracking-widest uppercase px-2 py-0.5 rounded border ${s.bg} ${s.text} ${s.border}`}
    >
      {label || s.label}
    </span>
  )
}

function CopyButton({ label, icon, getText, data }) {
  const [state, setState] = useState('idle')

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(getText(data))
      setState('copied')
      setTimeout(() => setState('idle'), 2000)
    } catch {
      setState('error')
      setTimeout(() => setState('idle'), 2000)
    }
  }

  const labels = { idle: label, copied: 'Copied!', error: 'Failed' }
  const colors = {
    idle: 'border-ink text-ink hover:bg-ink hover:text-paper',
    copied: 'border-emerald-600 text-emerald-600 bg-emerald-50',
    error: 'border-red-500 text-red-500',
  }

  return (
    <button
      onClick={handleClick}
      className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-widest uppercase border transition-all duration-150 ${colors[state]}`}
    >
      <span className="text-sm">{icon}</span>
      {labels[state]}
    </button>
  )
}

function Brief({ data }) {
  return (
    <article className="max-w-3xl mx-auto py-12 px-6">
      {/* Masthead */}
      <header className="border-t-4 border-ink pt-6 mb-8">
        <p className="text-[10px] font-semibold tracking-[0.25em] uppercase text-muted mb-3">
          Investor Relations · Morning Brief
        </p>
        <h1 className="font-serif text-4xl font-bold leading-tight text-ink">
          {data.company}{' '}
          <span className="font-serif italic font-normal text-muted">({data.ticker})</span>
        </h1>
        <p className="mt-2 text-sm text-muted font-light tracking-wide">{data.date}</p>
      </header>

      <hr className="border-rule mb-10" />

      {/* Top Themes */}
      <section className="mb-12">
        <h2 className="text-[10px] font-semibold tracking-[0.25em] uppercase text-muted mb-5">
          Top Themes
        </h2>
        <div className="space-y-0">
          {data.themes.map((theme, i) => (
            <div key={theme.id}>
              <div className="py-5 flex gap-5">
                <span className="font-serif text-3xl font-bold text-rule leading-none mt-1 select-none w-6 shrink-0">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-serif text-lg font-bold leading-snug text-ink mb-1">
                    {theme.headline}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted font-light">{theme.summary}</p>
                </div>
              </div>
              {i < data.themes.length - 1 && <hr className="border-rule" />}
            </div>
          ))}
        </div>
      </section>

      <hr className="border-rule mb-10" />

      {/* Top 5 Items */}
      <section className="mb-12">
        <h2 className="text-[10px] font-semibold tracking-[0.25em] uppercase text-muted mb-5">
          Top 5 Items to Watch
        </h2>
        <div className="space-y-0">
          {data.items.map((item, i) => (
            <div key={item.rank}>
              <div className="py-7">
                {/* Rank + source row */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-sans text-xs font-semibold text-muted tracking-widest uppercase">
                    #{item.rank}
                  </span>
                  <SourceBadge type={item.sourceType} label={item.source} />
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl font-bold leading-snug text-ink mb-4">
                  {item.title}
                </h3>

                {/* Meta grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border border-rule">
                  <MetaCell label="Why It Matters" value={item.whyItMatters} />
                  <MetaCell label="Action" value={item.action} border />
                  <MetaCell label="Owner" value={item.owner} border chip />
                </div>
              </div>
              {i < data.items.length - 1 && <hr className="border-rule" />}
            </div>
          ))}
        </div>
      </section>

      <hr className="border-rule mb-8" />

      {/* Copy buttons */}
      <section>
        <p className="text-[10px] font-semibold tracking-[0.25em] uppercase text-muted mb-4">
          Export
        </p>
        <div className="flex flex-wrap gap-3">
          <CopyButton
            label="Copy as Email"
            icon="✉"
            getText={buildEmailText}
            data={data}
          />
          <CopyButton
            label="Copy as Slack"
            icon="#"
            getText={buildSlackText}
            data={data}
          />
        </div>
      </section>

      {/* Footer rule */}
      <div className="mt-16 border-t-2 border-ink pt-4">
        <p className="text-[10px] text-muted tracking-widest uppercase">
          IR Morning Brief · For internal use only
        </p>
      </div>
    </article>
  )
}

function MetaCell({ label, value, border, chip }) {
  return (
    <div className={`p-4 ${border ? 'sm:border-l border-t sm:border-t-0 border-rule' : ''} bg-paper`}>
      <p className="text-[9px] font-semibold tracking-[0.2em] uppercase text-muted mb-1.5">{label}</p>
      {chip ? (
        <span className="inline-block bg-accent-light text-accent text-xs font-semibold px-2.5 py-1 rounded-sm">
          {value}
        </span>
      ) : (
        <p className="text-sm leading-relaxed text-ink font-light">{value}</p>
      )}
    </div>
  )
}

export default function App() {
  const [company, setCompany] = useState('')
  const [ticker, setTicker] = useState('')
  const [brief, setBrief] = useState(null)
  const [loading, setLoading] = useState(false)
  const briefRef = useRef(null)

  const handleGenerate = () => {
    if (!company.trim() || !ticker.trim()) return
    setLoading(true)
    setTimeout(() => {
      setBrief(generateDemoData(company.trim(), ticker.trim()))
      setLoading(false)
      setTimeout(() => briefRef.current?.scrollIntoView({ behavior: 'smooth' }), 50)
    }, 600)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleGenerate()
  }

  return (
    <div className="min-h-screen bg-paper">
      {/* Top bar */}
      <div className="border-b-2 border-ink">
        <div className="max-w-3xl mx-auto px-6 py-5 flex items-baseline justify-between">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-muted">
              Investor Relations
            </span>
            <h1 className="font-serif text-2xl font-bold text-ink leading-none mt-0.5">
              Morning Brief
            </h1>
          </div>
          <span className="text-[10px] text-muted tracking-widest uppercase hidden sm:block">
            {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Input section */}
      <div className="max-w-3xl mx-auto px-6 pt-12 pb-10">
        <p className="text-sm text-muted mb-6 leading-relaxed max-w-lg">
          Enter a company name and ticker to generate a structured IR morning brief with top themes,
          ranked items, and ready-to-send summaries.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label className="block text-[9px] font-semibold tracking-[0.2em] uppercase text-muted mb-1.5">
              Company Name
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g. PayPal"
              className="w-full border border-rule bg-white px-4 py-2.5 text-sm text-ink placeholder:text-rule focus:outline-none focus:border-ink transition-colors"
            />
          </div>
          <div className="w-full sm:w-36">
            <label className="block text-[9px] font-semibold tracking-[0.2em] uppercase text-muted mb-1.5">
              Ticker
            </label>
            <input
              type="text"
              value={ticker}
              onChange={(e) => setTicker(e.target.value.toUpperCase())}
              onKeyDown={handleKeyDown}
              placeholder="e.g. PYPL"
              maxLength={10}
              className="w-full border border-rule bg-white px-4 py-2.5 text-sm text-ink uppercase placeholder:text-rule placeholder:normal-case focus:outline-none focus:border-ink transition-colors"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={handleGenerate}
              disabled={!company.trim() || !ticker.trim() || loading}
              className="w-full sm:w-auto px-6 py-2.5 bg-ink text-paper text-xs font-semibold tracking-widest uppercase disabled:opacity-40 disabled:cursor-not-allowed hover:bg-accent transition-colors duration-150"
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Generating
                </span>
              ) : (
                'Generate Brief'
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Brief output */}
      {brief && (
        <div ref={briefRef} className="border-t border-rule">
          <Brief data={brief} />
        </div>
      )}
    </div>
  )
}
