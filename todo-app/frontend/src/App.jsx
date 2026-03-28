import { useState, useEffect } from 'react'
import axios from 'axios'

const PRIORITIES = ['high', 'medium', 'low']
const CATEGORIES = ['All', 'Work', 'Personal', 'Shopping', 'Health', 'Other']
const FILTERS = ['all', 'active', 'completed']

export default function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [priority, setPriority] = useState('medium')
  const [category, setCategory] = useState('Personal')
  const [filter, setFilter] = useState('all')
  const [activeCategory, setActiveCategory] = useState('All')
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')
  const [loading, setLoading] = useState(true)
  const [dueDate, setDueDate] = useState('')

  useEffect(() => { fetchTodos() }, [])

  const fetchTodos = async () => {
    try {
      const res = await axios.get('/api/todos')
      setTodos(res.data)
    } catch { setTodos([]) }
    finally { setLoading(false) }
  }

  const addTodo = async (e) => {
    e.preventDefault()
    if (!input.trim()) return
    const newTodo = {
      text: input.trim(), priority, category,
      completed: false, dueDate: dueDate || null,
      createdAt: new Date().toISOString()
    }
    try {
      const res = await axios.post('/api/todos', newTodo)
      setTodos(prev => [res.data, ...prev])
    } catch {
      setTodos(prev => [{ ...newTodo, _id: Date.now().toString() }, ...prev])
    }
    setInput(''); setDueDate('')
  }

  const toggleTodo = async (id) => {
    const todo = todos.find(t => t._id === id)
    const updated = { ...todo, completed: !todo.completed }
    setTodos(prev => prev.map(t => t._id === id ? updated : t))
    try { await axios.put(`/api/todos/${id}`, updated) } catch {}
  }

  const deleteTodo = async (id) => {
    setTodos(prev => prev.filter(t => t._id !== id))
    try { await axios.delete(`/api/todos/${id}`) } catch {}
  }

  const saveEdit = async (id) => {
    const updated = { ...todos.find(t => t._id === id), text: editText }
    setTodos(prev => prev.map(t => t._id === id ? updated : t))
    try { await axios.put(`/api/todos/${id}`, updated) } catch {}
    setEditId(null)
  }

  const clearCompleted = async () => {
    const completed = todos.filter(t => t.completed)
    setTodos(prev => prev.filter(t => !t.completed))
    try { await Promise.all(completed.map(t => axios.delete(`/api/todos/${t._id}`))) } catch {}
  }

  const filtered = todos.filter(t => {
    const matchFilter = filter === 'all' || (filter === 'active' ? !t.completed : t.completed)
    const matchCat = activeCategory === 'All' || t.category === activeCategory
    return matchFilter && matchCat
  })

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length,
  }

  const prioColor = { high: 'text-red-500', medium: 'text-amber-500', low: 'text-emerald-500' }
  const prioBg = { high: 'bg-red-100 text-red-700', medium: 'bg-amber-100 text-amber-700', low: 'bg-emerald-100 text-emerald-700' }

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      <div className="max-w-2xl mx-auto px-4 py-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="font-['Syne'] text-4xl font-black text-[#1a1a2e] tracking-tight">
            Task<span className="text-[#6366f1]">r</span>
          </h1>
          <p className="text-gray-400 mt-1 font-['Nunito']">MERN Stack Todo Application</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: 'Total', value: stats.total, color: 'bg-[#1a1a2e] text-white' },
            { label: 'Active', value: stats.active, color: 'bg-[#6366f1] text-white' },
            { label: 'Done', value: stats.completed, color: 'bg-emerald-500 text-white' },
          ].map(s => (
            <div key={s.label} className={`${s.color} rounded-2xl p-4 text-center`}>
              <div className="text-2xl font-black font-['Syne']">{s.value}</div>
              <div className="text-xs opacity-80 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Add Todo Form */}
        <form onSubmit={addTodo} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4">
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Add a new task..."
              className="flex-1 bg-[#f5f5f5] rounded-xl px-4 py-3 text-[#1a1a2e] text-sm focus:outline-none focus:ring-2 focus:ring-[#6366f1] font-['Nunito']"
            />
            <button type="submit"
              className="bg-[#6366f1] text-white px-5 py-3 rounded-xl font-bold hover:bg-[#4f46e5] transition-colors text-lg">
              +
            </button>
          </div>
          <div className="flex gap-2 flex-wrap">
            {/* Priority */}
            <div className="flex gap-1">
              {PRIORITIES.map(p => (
                <button key={p} type="button" onClick={() => setPriority(p)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold capitalize border transition-all
                    ${priority === p ? prioBg[p] + ' border-transparent' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                  {p}
                </button>
              ))}
            </div>
            {/* Category */}
            <select value={category} onChange={e => setCategory(e.target.value)}
              className="bg-[#f5f5f5] text-gray-600 text-xs px-3 py-1 rounded-lg border border-gray-200 focus:outline-none">
              {CATEGORIES.slice(1).map(c => <option key={c}>{c}</option>)}
            </select>
            {/* Due date */}
            <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)}
              className="bg-[#f5f5f5] text-gray-600 text-xs px-3 py-1 rounded-lg border border-gray-200 focus:outline-none" />
          </div>
        </form>

        {/* Filters */}
        <div className="flex gap-2 mb-3 flex-wrap">
          <div className="flex bg-white rounded-xl border border-gray-100 p-1 shadow-sm">
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-lg text-sm capitalize font-medium transition-all
                  ${filter === f ? 'bg-[#1a1a2e] text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                {f}
              </button>
            ))}
          </div>
          <div className="flex gap-1 flex-wrap">
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setActiveCategory(c)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all
                  ${activeCategory === c ? 'bg-[#6366f1] text-white border-[#6366f1]' : 'border-gray-200 text-gray-500 bg-white hover:border-[#6366f1]'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Todo List */}
        <div className="space-y-2">
          {loading ? (
            <div className="text-center py-12 text-gray-400">Loading tasks...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-3">✅</div>
              <p className="text-gray-400 font-['Nunito']">
                {filter === 'completed' ? 'No completed tasks' : 'All clear! Add a task above.'}
              </p>
            </div>
          ) : filtered.map((todo, idx) => (
            <div key={todo._id}
              className={`todo-item bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3 
                priority-${todo.priority} ${todo.completed ? 'task-done opacity-60' : ''}`}
              style={{ animationDelay: `${idx * 0.05}s` }}>

              <button onClick={() => toggleTodo(todo._id)}
                className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all check-pop
                  ${todo.completed ? 'bg-[#6366f1] border-[#6366f1]' : 'border-gray-300 hover:border-[#6366f1]'}`}>
                {todo.completed && <span className="text-white text-xs">✓</span>}
              </button>

              <div className="flex-1 min-w-0">
                {editId === todo._id ? (
                  <input value={editText} onChange={e => setEditText(e.target.value)}
                    onBlur={() => saveEdit(todo._id)} onKeyDown={e => e.key === 'Enter' && saveEdit(todo._id)}
                    autoFocus className="w-full bg-[#f5f5f5] rounded-lg px-3 py-1 text-sm focus:outline-none" />
                ) : (
                  <div>
                    <span className={`task-text text-sm font-medium text-[#1a1a2e] ${todo.completed ? 'line-through text-gray-400' : ''}`}>
                      {todo.text}
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${prioBg[todo.priority]}`}>{todo.priority}</span>
                      <span className="text-xs text-gray-400">{todo.category}</span>
                      {todo.dueDate && <span className="text-xs text-gray-400">📅 {new Date(todo.dueDate).toLocaleDateString()}</span>}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-1 flex-shrink-0">
                <button onClick={() => { setEditId(todo._id); setEditText(todo.text) }}
                  className="text-gray-400 hover:text-[#6366f1] text-sm p-1 rounded transition-colors">✏️</button>
                <button onClick={() => deleteTodo(todo._id)}
                  className="text-gray-400 hover:text-red-500 text-sm p-1 rounded transition-colors">🗑️</button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {stats.completed > 0 && (
          <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
            <span className="text-xs text-gray-400">{stats.active} item{stats.active !== 1 ? 's' : ''} left</span>
            <button onClick={clearCompleted}
              className="text-xs text-gray-400 hover:text-red-500 transition-colors">
              Clear completed ({stats.completed})
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
