import { useState } from 'react'

import './App.css'
import Meaw from './Billu'
import Kallu from './kalo'
import Friends from './friends'
import Countries from './Components/countries/countries'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
       <h1>React Core Concept</h1> 
       </div>
        <Countries></Countries>
        <Friends></Friends>
        <Kallu></Kallu>
        <Meaw></Meaw>
        
         
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          Mew Mew {count}
        </button>
       
        
      </div>
      <p className="read-the-docs">
        HI GUYS. THIS IS JUST FOR LEARNIG PURPOSE. SO LEARN WITH FUN AND ENJOY YOUR LEARNING JOURNEY...
      </p>
    </>
  )
}

export default App
