
const dotenv = require('dotenv')
dotenv.config()
const express = require('express')
const morgan = require('morgan')
const mongoose = require('mongoose')
const methodOverride = require('method-override')
const Car = require('./models/car.js')

const app = express()
app.use(express.static('public'))

// connect to MongoDB
mongoose.connect(process.env.MONGODB_URI).catch((error) => {
  console.log('MongoDB connection error:', error.message)
})

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})

app.get('/', (req, res) => {
  res.render('home.ejs')
})
app.listen(3000, () => {
  console.log('Listening on port 3000')
})
