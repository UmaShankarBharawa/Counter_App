
import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [isDisabled, setIsDisabled] = useState(false)


  if(count <= 0 && !isDisabled){
    setIsDisabled(true)
  }else if(count > 0 && isDisabled){
    setIsDisabled(false)
  }

  const handleIncrease = () => {
    setCount(count + 1)
  }
  const handleDecrease = () => {
    setCount(count - 1)
  }
  const handleReset = () => {
    setCount(0)
  }


  return (
    <div className='container'>
      <div>
        <h1 className='heading'>Count: {count}</h1>
        <div className='btns'>
          <button disabled={isDisabled} onClick={handleDecrease} className='decreaseBtn' style={isDisabled ? {cursor:"not-allowed", backgroundColor: "gray"}: null}>Decrease -</button>
          <button onClick={handleIncrease} className='increaseBtn'>Increase +</button>
          <button onClick={handleReset} className='resetBtn'>Reset</button>
        </div>
      </div>
    </div>
  )
}

export default App
