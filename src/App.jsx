import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Meaw from './Billu'
import Kallu from './kalo'
import Friends from './friends'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
       <h1>React Core Concept</h1> 
       </div>
        <Friends></Friends>
        <Kallu></Kallu>
        <Meaw></Meaw>
        
         
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          Mew Mew {count}
        </button>
       
        
      </div>
      <p className="read-the-docs">
        HI AURITRO....
      </p>
    </>
  )
}

export default App
