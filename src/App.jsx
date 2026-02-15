import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react';
import Navbar from './components/Navbar';



function App() {
  const [count, setCount] = useState(1);
  useEffect(() => {
  alert("Welcome to my page")
  }, [])
  useEffect(() => {
  alert("Count was changed")
  }, [count])
  
  return (
    <>
      <Navbar color="cyan" />
      <div>The count is {count}</div>
      <button onClick={() => setCount(count + 1)}>Update Count</button>

    </>
  )
}

export default App
