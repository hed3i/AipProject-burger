const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/tc2024');

const Burger = require('./models/burger.js').Burger;

const goodBurger = new Burger({
  title: "Black Burger",
  nick: "blackburger",
  avatar: "/images/blackburger.jpg",
  desc: "Чёрный бургер с говяжьим патти и сыром."
});

goodBurger.save()
  .then(() => {
    console.log('✅ Black Burger сохранён!');
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('❌ Ошибка:', err.message);
    mongoose.connection.close();
  });