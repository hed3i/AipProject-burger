var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.cookie('greeting', 'Добро пожаловать в Бургерную!')
     .render('index', { title: 'Бургерная' });
});

module.exports = router;
