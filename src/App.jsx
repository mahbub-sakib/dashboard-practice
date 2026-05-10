import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Sidebar from "./components/Sidebar/Sidebar";
import './App.css'

function App() {


  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-main">
        <h1 style={{ color: "#cdd6f4" }}>Dashboard</h1>
      </main>
    </div>
  )
}

export default App
