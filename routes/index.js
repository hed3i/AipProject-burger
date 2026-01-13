var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  res.send(`
    <h1>🍔 Мой сайт бургеров </h1>
    <ul>
      <li><a href="/cheeseburger">Чизбургер</a></li>
      <li><a href="/chickenburger">Куриный бургер</a></li>
      <li><a href="/doublecheeseburger">Двойной чизбургер</a></li>
    </ul>
  `);
});

/* Страница Чизбургер */
router.get('/cheeseburger', function(req, res, next) {
  res.render('burger', {
    title: "Чизбургер",
    picture: "/images/cheeseburger.jpg",
    desc: "Сочный говяжий бургер с сыром чеддер и свежими овощами."
  });
});

/* Страница Куриный бургер */
router.get('/chickenburger', function(req, res, next) {
  res.render('burger', {
    title: "Куриный бургер",
    picture: "/images/chickenburger.jpg",
    desc: "Нежная куриная котлета в панировке с соусом и салатом."
  });
});

/* Страница Двойной чизбургер */
router.get('/doublecheeseburger', function(req, res, next) {
  res.render('burger', {
    title: "Двойной чизбургер",
    picture: "/images/doublecheeseburger.png",
    desc: "Два говяжьих патти, два слоя сыра и фирменный соус в мягкой булочке."
  });
});

module.exports = router;
