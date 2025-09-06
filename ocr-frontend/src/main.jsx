import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import './index.css'
import Home from './pages/Home.jsx'
import History from './pages/History.jsx'

function Layout(){
  return (
    <div>
      <header className="bg-white border-b border-border">
        <div className="container flex items-center justify-between">
          <h1 className="text-xl font-bold">OCR Studio</h1>
          <nav className="flex gap-4">
            <NavLink to="/" className={({isActive}) => isActive ? "text-sky font-semibold" : "text-gray-600 hover:text-sky"}>Home</NavLink>
            <NavLink to="/history" className={({isActive}) => isActive ? "text-sky font-semibold" : "text-gray-600 hover:text-sky"}>History</NavLink>
          </nav>
        </div>
      </header>
      <main className="container py-6">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/history" element={<History/>}/>
        </Routes>
      </main>
      <footer className="border-t border-border">
        <div className="container text-sm text-gray-500 py-4">© {new Date().getFullYear()} OCR Studio • smooth pastel vibes</div>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<BrowserRouter><Layout/></BrowserRouter>)
