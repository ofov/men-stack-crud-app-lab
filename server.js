
const dotenv = require('dotenv')
dotenv.config()
const express = require('express')
const morgan = require('morgan')
const mongoose = require('mongoose')
const methodOverride = require('method-override')
const Car = require('./models/car.js')

const app = express()
app.use(morgan('dev'))
app.use(express.urlencoded({ extended: false }))
app.use(methodOverride('_method'))
app.use(express.static('public'))

// connect to MongoDB
mongoose.connect(process.env.MONGODB_URI).catch((error) => {
  console.log('MongoDB connection error:', error.message)
})

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})
app.get('/cars/new', (req, res) => {
  res.render('cars/new.ejs')
})
app.post('/cars', async (req, res) => {
  const createdcar = await Car.create(req.body)
  console.log(createdcar)
  res.redirect('/cars')
})
app.get('/cars', async (req, res) => {
  const allCars = await Car.find({})
  console.log(allCars)
  res.render('cars/index.ejs', { cars: allCars })
})
app.get('/cars/:carId', async (req, res) => {
  const carId = await Car.findById(req.params.carId)
  console.log(carId)
  res.render('cars/show.ejs', { car: carId })
})
app.get('/cars/:carId/edit', async (req, res) => {
  const car = await Car.findById(req.params.carId)
  res.render('cars/edit.ejs', { car })
})
app.put('/cars/:carId', async (req, res) => {
  await Car.findByIdAndUpdate(req.params.carId, req.body)
  res.redirect(`/cars/${req.params.carId}`)
})
app.delete('/cars/:carId', async (req, res) => {
  await Car.findByIdAndDelete(req.params.carId)
  res.redirect('/cars')
})

app.get('/', (req, res) => {
  res.render('home.ejs')
})
app.listen(3000, () => {
  console.log('Listening on port 3000')
})
