import { useState, useContext } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../App'

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { setUser } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const endpoint = isSignUp ? '/api/auth/register' : '/api/auth/login'
      const res = await axios.post(endpoint, form)
      setUser(res.data.user)
      navigate('/browse')
    } catch (err) {
      // Demo mode: allow login without backend
      if (form.email && form.password) {
        setUser({ name: form.name || form.email.split('@')[0], email: form.email })
        navigate('/browse')
      } else {
        setError(err.response?.data?.message || 'Please fill all fields')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#141414] flex items-center justify-center px-4"
      style={{
        backgroundImage: 'url(https://picsum.photos/seed/loginbg/1600/900)',
        backgroundSize: 'cover',
      }}>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 bg-black/75 backdrop-blur-sm p-8 md:p-12 rounded-2xl w-full max-w-md">
        <Link to="/">
          <span className="text-[#E50914] font-['Bebas_Neue'] text-3xl tracking-wider">NETFLIXX</span>
        </Link>
        <h2 className="text-white text-2xl font-bold mt-6 mb-8">{isSignUp ? 'Create Account' : 'Sign In'}</h2>

        {error && <div className="bg-[#E50914]/20 border border-[#E50914] text-[#E50914] px-4 py-3 rounded mb-4 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <input type="text" placeholder="Full Name" value={form.name}
              onChange={e => setForm({...form, name: e.target.value})}
              className="w-full bg-[#333] text-white px-4 py-4 rounded-lg focus:outline-none focus:bg-[#454545] transition-colors" />
          )}
          <input type="email" placeholder="Email" value={form.email} required
            onChange={e => setForm({...form, email: e.target.value})}
            className="w-full bg-[#333] text-white px-4 py-4 rounded-lg focus:outline-none focus:bg-[#454545] transition-colors" />
          <input type="password" placeholder="Password" value={form.password} required
            onChange={e => setForm({...form, password: e.target.value})}
            className="w-full bg-[#333] text-white px-4 py-4 rounded-lg focus:outline-none focus:bg-[#454545] transition-colors" />

          <button type="submit" disabled={loading}
            className="w-full bg-[#E50914] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#f40612] transition-colors disabled:opacity-50">
            {loading ? 'Loading...' : isSignUp ? 'Sign Up' : 'Sign In'}
          </button>
        </form>

        <p className="text-gray-400 mt-6 text-sm">
          {isSignUp ? 'Already have an account?' : 'New to NetflixX?'}{' '}
          <button onClick={() => setIsSignUp(!isSignUp)} className="text-white font-bold hover:underline">
            {isSignUp ? 'Sign In' : 'Sign Up Now'}
          </button>
        </p>
      </div>
    </div>
  )
}
