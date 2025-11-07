"use client"
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [data, setData] = useState("")

useEffect(() => {
  (async () => {
    try {
      const res = await fetch("http://localhost:4000/api");
      const data = await res.json();
      console.log("parsed JSON:", data);
      setData(data.message);
    } catch (e) {
      console.error("fetch error:", e);
    }
  })();
}, []);

  return (
   <>
   <h1>My Frontened</h1>
   <h2>Data from the backened : {data}</h2>
   </>
  )
}

export default App
