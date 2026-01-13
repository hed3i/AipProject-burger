var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/cheeseburger', function(req, res, next) {
  res.send("<h1>Чизбургер</h1><p>Сочный говяжий бургер с сыром чеддер и свежими овощами.</p>");
});

router.get('/chickenburger', function(req, res, next) {
  res.send("<h1>Куриный бургер</h1><p>Нежная куриная котлета в панировке с соусом и салатом.</p>");
});

router.get('/doublecheeseburger', function(req, res, next) {
  res.send("<h1>Двойной чизбургер</h1><p>Два говяжьих патти, два слоя сыра и фирменный соус в мягкой булочке.</p>");
});

module.exports = router;
