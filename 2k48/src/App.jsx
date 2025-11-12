import { useState } from 'react'
import './App.css'
import ArrayComponent from './components/grid/index.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Game 2k48</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <ArrayComponent />
      </div>
    </>
  )
}

export default App
