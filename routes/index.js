var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  res.render('index', { title: 'Мой сайт бургеров' });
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
