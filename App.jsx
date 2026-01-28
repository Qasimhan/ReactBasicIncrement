import React from 'react'
import './App.css'
import{ BrowserRouter , Route, Routes } from 'react-router-dom'
import Admin from './Admin.jsx'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/Admin" element={<Admin />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
