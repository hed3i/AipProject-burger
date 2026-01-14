var express = require('express');
var router = express.Router();

var Burger = require('../models/burger').Burger;
var checkAuth = require('../middlewares/checkAuth');

router.get('/', function(req, res, next) {
  res.send('Раздел "Бургеры" — выберите бургер из меню');
});

router.get('/:nick', checkAuth, async function(req, res, next) {
  var burgers = await Burger.find({ nick: req.params.nick });
  
  console.log('Найдено бургеров:', burgers);

  if (!burgers.length) {
    return next(new Error("Бургер не найден"));
  }

  var burger = burgers[0];
  res.render('burger', {
    title: burger.title,
    picture: burger.avatar,
    desc: burger.desc
  });
});

module.exports = router;