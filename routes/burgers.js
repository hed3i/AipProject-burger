var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  res.send('Раздел "Бургеры" — выберите бургер из меню');
});

router.get('/:nick', function(req, res, next) {
  res.send(`Вы выбрали бургер: ${req.params.nick}`);
});

module.exports = router;