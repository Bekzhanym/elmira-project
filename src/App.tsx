import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <div className="container">
        <h1>Добро пожаловать в Elmira Project</h1>
        <p className="subtitle">React + TypeScript + Vite</p>
        
        <div className="card">
          <button onClick={() => setCount((count) => count + 1)}>
            Счётчик: {count}
          </button>
          <p>
            Отредактируйте <code>src/App.tsx</code> и сохраните для тестирования HMR
          </p>
        </div>

        <div className="info">
          <p>
            Нажмите на логотип Vite и React, чтобы узнать больше
          </p>
        </div>
      </div>
    </div>
  )
}

export default App

