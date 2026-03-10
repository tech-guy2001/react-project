import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route, Link } from "react-router";

import Homepage from './components/Homepage'
import Aboutpage from './components/Aboutpage'
import Scoreboad from './components/scoreboad';



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   

   
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<Aboutpage />} />
        <Route path="/score" element={<Scoreboad />} />
        
      </Routes>
 
    </>
  )
}

export default App
