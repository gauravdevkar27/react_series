import { useState } from 'react'
import './App.css'

function App() {
  
  let [counter, setCounter] = useState(0);
 
  const addValue = () => {
    console.log("clicked", counter);
    setCounter(counter+1);
    
  }
  return (
    <>
      <h1>Chai aur react</h1>
      <h2>couter value: {counter}</h2>

      <button onClick={addValue}>Add Value</button>
      <br/>
      <button>Remove value</button>
    </>
  )
}

export default App
