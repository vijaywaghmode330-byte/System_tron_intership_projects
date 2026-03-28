import { Routes, Route } from 'react-router-dom'
import { useState, createContext, useContext } from 'react'
import Home from './pages/Home.jsx'
import Browse from './pages/Browse.jsx'
import Login from './pages/Login.jsx'
import Navbar from './components/Navbar.jsx'

export const AuthContext = createContext(null)

export default function App() {
  const [user, setUser] = useState(null)

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </AuthContext.Provider>
  )
}
