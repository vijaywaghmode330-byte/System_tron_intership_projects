import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/netflix')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB:', err))

// Schemas
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
})

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  genre: String,
  rating: Number,
  year: Number,
  thumbnail: String,
  description: String,
})

const User = mongoose.model('User', userSchema)
const Movie = mongoose.model('Movie', movieSchema)

// Seed movies
const seedMovies = async () => {
  const count = await Movie.countDocuments()
  if (count === 0) {
    const movies = [
      { title: 'Inception', genre: 'Sci-Fi', rating: 8.8, year: 2010, description: 'A thief enters dreams to steal secrets.' },
      { title: 'The Dark Knight', genre: 'Action', rating: 9.0, year: 2008, description: 'Batman faces the Joker in Gotham.' },
      { title: 'Interstellar', genre: 'Sci-Fi', rating: 8.6, year: 2014, description: 'Astronauts travel through a wormhole.' },
      { title: 'Parasite', genre: 'Drama', rating: 8.6, year: 2019, description: 'Two families become intertwined.' },
      { title: 'Joker', genre: 'Drama', rating: 8.4, year: 2019, description: 'The origin story of Batman\'s nemesis.' },
      { title: 'Dune', genre: 'Sci-Fi', rating: 8.0, year: 2021, description: 'A noble family controls a desert planet.' },
      { title: 'Oppenheimer', genre: 'Drama', rating: 8.9, year: 2023, description: 'The story of the atomic bomb.' },
      { title: 'The Matrix', genre: 'Action', rating: 8.7, year: 1999, description: 'A hacker discovers reality is a simulation.' },
      { title: 'Get Out', genre: 'Horror', rating: 7.7, year: 2017, description: 'A man uncovers disturbing secrets.' },
      { title: 'Everything Everywhere', genre: 'Sci-Fi', rating: 7.8, year: 2022, description: 'A woman explores parallel universes.' },
      { title: 'The Shawshank Redemption', genre: 'Drama', rating: 9.3, year: 1994, description: 'A banker copes with life in prison.' },
      { title: 'Pulp Fiction', genre: 'Thriller', rating: 8.9, year: 1994, description: 'Interwoven tales of crime in LA.' },
    ]
    await Movie.insertMany(movies)
    console.log('🎬 Movies seeded')
  }
}
seedMovies()

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    const existing = await User.findOne({ email })
    if (existing) return res.status(400).json({ message: 'User already exists' })
    const hashed = await bcrypt.hash(password, 12)
    const user = new User({ name, email, password: hashed })
    await user.save()
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'secret123', { expiresIn: '7d' })
    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } })
  } catch (err) { res.status(500).json({ message: err.message }) }
})

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user) return res.status(400).json({ message: 'User not found' })
    const match = await bcrypt.compare(password, user.password)
    if (!match) return res.status(400).json({ message: 'Invalid password' })
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'secret123', { expiresIn: '7d' })
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } })
  } catch (err) { res.status(500).json({ message: err.message }) }
})

// Movie Routes
app.get('/api/movies', async (req, res) => {
  try {
    const { genre, search } = req.query
    let query = {}
    if (genre) query.genre = genre
    if (search) query.title = { $regex: search, $options: 'i' }
    const movies = await Movie.find(query)
    res.json(movies)
  } catch (err) { res.status(500).json({ message: err.message }) }
})

app.post('/api/movies', async (req, res) => {
  try {
    const movie = new Movie(req.body)
    await movie.save()
    res.status(201).json(movie)
  } catch (err) { res.status(400).json({ message: err.message }) }
})

const PORT = process.env.PORT || 5001
app.listen(PORT, () => console.log(`🚀 Netflix server on port ${PORT}`))
