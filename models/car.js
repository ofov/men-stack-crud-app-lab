const mongoose = require('mongoose')

const carSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  brand:       { type: String, required: true },
  model:       { type: String, required: true },
  year:        { type: Number, required: true },
  color:       { type: String },
  price:       { type: Number },
  description: { type: String },
})

const Car = mongoose.model('Car', carSchema)
module.exports = Car