import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/connect4')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB:', err))

const gameSchema = new mongoose.Schema({
  winner: { type: String, required: true },
  mode: { type: String, enum: ['2 Player', 'vs AI'], default: '2 Player' },
  timestamp: { type: Date, default: Date.now }
})

const Game = mongoose.model('Game', gameSchema)

// Save a game result
app.post('/api/games', async (req, res) => {
  try {
    const game = new Game(req.body)
    await game.save()
    res.status(201).json(game)
  } catch (err) { res.status(400).json({ error: err.message }) }
})

// Get all games
app.get('/api/games', async (req, res) => {
  try {
    const games = await Game.find().sort({ timestamp: -1 }).limit(50)
    res.json(games)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// Leaderboard: top winners by win count
app.get('/api/games/leaderboard', async (req, res) => {
  try {
    const leaderboard = await Game.aggregate([
      { $group: { _id: '$winner', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ])
    res.json(leaderboard)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

const PORT = process.env.PORT || 5003
app.listen(PORT, () => console.log(`🚀 Connect4 server on port ${PORT}`))
