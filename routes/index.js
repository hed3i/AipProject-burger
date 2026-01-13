var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  req.session.greeting = "Добро пожаловать в Бургерную!";
  res.render('index', { title: 'Бургерная' });
});

module.exports = router;
