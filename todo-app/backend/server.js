import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/todoapp')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB:', err))

const todoSchema = new mongoose.Schema({
  text: { type: String, required: true },
  completed: { type: Boolean, default: false },
  priority: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' },
  category: { type: String, default: 'Personal' },
  dueDate: { type: Date },
  createdAt: { type: Date, default: Date.now }
})

const Todo = mongoose.model('Todo', todoSchema)

app.get('/api/todos', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 })
    res.json(todos)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

app.post('/api/todos', async (req, res) => {
  try {
    const todo = new Todo(req.body)
    await todo.save()
    res.status(201).json(todo)
  } catch (err) { res.status(400).json({ error: err.message }) }
})

app.put('/api/todos/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(todo)
  } catch (err) { res.status(400).json({ error: err.message }) }
})

app.delete('/api/todos/:id', async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id)
    res.json({ message: 'Todo deleted' })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

app.delete('/api/todos', async (req, res) => {
  try {
    await Todo.deleteMany({ completed: true })
    res.json({ message: 'Completed todos cleared' })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

const PORT = process.env.PORT || 5002
app.listen(PORT, () => console.log(`🚀 Todo server on port ${PORT}`))
