const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/tc2024');

const burgerSchema = new mongoose.Schema({
  title: String,
  nick: String,
  avatar: String,
  desc: String
});

burgerSchema.methods.getInfo = function() {
  return `${this.title} — ${this.desc}`;
};

const Burger = mongoose.model('Burger', burgerSchema);

const testBurger = new Burger({
  title: "Black Burger",
  nick: "blackburger",
  avatar: "/images/blackburger.jpg",
  desc: "Экстравагантный бургер с чёрной булочкой, сочным говяжьим патти, расплавленным сыром моцарелла, маринованными огурцами и острым чесночным соусом."
});

testBurger.save()
  .then(() => {
    console.log(testBurger.getInfo()); 
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('Ошибка:', err);
    mongoose.connection.close();
  });