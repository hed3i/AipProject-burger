const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const burgerSchema = new Schema({
  title: String,
  nick: {
    type: String,
    unique: true,     
    required: true    
  },
  avatar: String,
  desc: String,
  created: {
    type: Date,
    default: Date.now
  }
});

module.exports.Burger = mongoose.model('Burger', burgerSchema);