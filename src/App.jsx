import { useState, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react';
import Navbar from './components/Navbar';



function App() {
  const [count, setCount] = useState(1);
  const [color, setColor] = useState(0) 
  const a = useRef(0);
  useEffect(() => {
    a.current = a.current + 1
    console.log(`rendering and the value of a is ${a.current}`)
  })
  
  // //run on every render
  // useEffect(() => {
  // alert("Hey I will run on every render")
  // })
  // //run only on first render
  // useEffect(() => {
  // alert("Welcome to my page")
  // }, [])
  // //run only after certain value is changed
  // useEffect(() => {
  // alert("Count was updated")
  // setColor(color + 1)
  // }, [count])
 
  
  return (
    <>
      {/* <Navbar color={"cyan" + color} /> */}
      <div>The count is {count}</div>
      <button onClick={() => setCount(count + 1)}>Update Count</button>

    </>
  )
}

export default App
