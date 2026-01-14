const mongoose = require('mongoose');
const crypto = require('crypto');

const Schema = mongoose.Schema;

const userSchema = new Schema({
  username: {
    type: String,
    unique: true,
    required: true,
    trim: true, 
    minlength: 3,
    maxlength: 30
  },
  hashedPassword: {
    type: String,
    required: true
  },
  salt: {
    type: String,
    required: true
  },
  created: {
    type: Date,
    default: Date.now
  }
});

userSchema.virtual('password')
  .set(function(password) {
    if (!password) {
      throw new Error('Пароль не может быть пустым');
    }
    this._plainPassword = password;
    this.salt = Math.random().toString(36).substring(2); 
    this.hashedPassword = this.encryptPassword(password);
  })
  .get(function() {
    return this._plainPassword;
  });

userSchema.methods.encryptPassword = function(password) {
  return crypto
    .createHmac('sha256', this.salt) 
    .update(password)
    .digest('hex');
};

userSchema.methods.checkPassword = function(password) {
  return this.encryptPassword(password) === this.hashedPassword;
};

userSchema.set('toJSON', { virtuals: false });
userSchema.set('toObject', { virtuals: false });

module.exports.User = mongoose.model('User', userSchema);