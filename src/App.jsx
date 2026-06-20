import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import bg_img from './assets/shoaib.png'
import './App.css'

const App = () => {

const [num , setnum ] = useState(0)

const upp = () => {
  setnum(num+1)
  console.log(num)

}

  return (
    <>
      <div className="diveone">
        <img src={bg_img} alt="" width={200} />
        <h1>Shoaib</h1>
        <span>{num}</span>
        <button onClick={upp}>incriment</button>
        
      </div>
    </>
  )
}

export default App
