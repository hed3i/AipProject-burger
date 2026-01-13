const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/tc2024');

const burgerSchema = new mongoose.Schema({
  title: String,
  nick: String,
  avatar: String,
  desc: String
});

const Burger = mongoose.model('Burger', burgerSchema);

const testBurger = new Burger({
  title: "Тестовый бургер",
  nick: "testburger",
  avatar: "/images/test.jpg",
  desc: "Это тестовый бургер из Mongoose."
});

testBurger.save()
  .then(() => {
    console.log('✅ Бургер сохранён!');
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('❌ Ошибка:', err);
    mongoose.connection.close();
  });