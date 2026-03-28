import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/calculator'
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err))

// Calculation Schema
const calculationSchema = new mongoose.Schema({
  expression: { type: String, required: true },
  result: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
})

const Calculation = mongoose.model('Calculation', calculationSchema)

// Routes
app.get('/api/calculations', async (req, res) => {
  try {
    const calcs = await Calculation.find().sort({ createdAt: -1 }).limit(20)
    res.json(calcs)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.post('/api/calculations', async (req, res) => {
  try {
    const { expression, result } = req.body
    const calc = new Calculation({ expression, result })
    await calc.save()
    res.status(201).json(calc)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

app.delete('/api/calculations', async (req, res) => {
  try {
    await Calculation.deleteMany({})
    res.json({ message: 'History cleared' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`🚀 Calculator server running on port ${PORT}`))
