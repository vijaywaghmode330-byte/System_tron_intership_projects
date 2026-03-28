import { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../App'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { user, setUser } = useContext(AuthContext)
  const navigate = useNavigate()

  if (typeof window !== 'undefined') {
    window.onscroll = () => setScrolled(window.scrollY > 50)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-16 py-4 flex items-center justify-between transition-all duration-300
      ${scrolled ? 'bg-[#141414]' : 'navbar-blur'}`}>
      <div className="flex items-center gap-8">
        <Link to="/">
          <span className="text-[#E50914] font-['Bebas_Neue'] text-4xl tracking-wider">NETFLIXX</span>
        </Link>
        <div className="hidden md:flex gap-6 text-sm text-gray-300">
          <Link to="/browse" className="hover:text-white transition-colors">Browse</Link>
          <Link to="/browse?genre=trending" className="hover:text-white transition-colors">Trending</Link>
          <Link to="/browse?genre=action" className="hover:text-white transition-colors">Action</Link>
          <Link to="/browse?genre=drama" className="hover:text-white transition-colors">Drama</Link>
        </div>
      </div>
      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-300">{user.name}</span>
            <button onClick={() => { setUser(null); navigate('/') }}
              className="text-sm text-gray-300 hover:text-white">Sign Out</button>
          </div>
        ) : (
          <Link to="/login"
            className="bg-[#E50914] text-white px-4 py-1.5 rounded text-sm font-semibold hover:bg-[#f40612] transition-colors">
            Sign In
          </Link>
        )}
      </div>
    </nav>
  )
}
