import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  const appTitle = import.meta.env.VITE_APP_TITLE || 'React + Vite Vercel Demo'
  const apiEnv = import.meta.env.VITE_API_ENV || 'development'

  return (
    <main className="card">
      <span className="badge">Deployed on Vercel</span>
      <h1>{appTitle}</h1>
      <p>
        This React + Vite demo application is ready for GitHub and Vercel deployment tutorials.
      </p>

      <div className="counter-box">
        <div className="count">{count}</div>
        <div className="btn-group">
          <button className="btn-secondary" onClick={() => setCount(count - 1)}>
            - Decrease
          </button>
          <button className="btn-secondary" onClick={() => setCount(0)}>
            Reset
          </button>
          <button className="btn-primary" onClick={() => setCount(count + 1)}>
            + Increase
          </button>
        </div>
      </div>

      <div className="env-info">
        Environment Mode: <strong>{apiEnv}</strong>
      </div>
    </main>
  )
}
