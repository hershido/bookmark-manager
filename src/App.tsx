import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
<div className="min-h-screen bg-bg flex items-center justify-center p-300">
      <div className="bg-surface text-primary border border-border rounded-12 p-300">
        <div className="text-preset-2">Config is loaded ✅</div>
        <div className="text-muted text-preset-4m mt-150">
          bg-bg / bg-surface / rounded-12 / p-300 / text-preset-2
        </div>
      </div>
    </div>
  )
}

export default App
