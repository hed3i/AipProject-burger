var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', {
    title: 'Бургерная',
    counter: req.session.counter
  });
});

/* GET login/registration page */
router.get('/logreg', function(req, res, next) {
  res.render('logreg', { title: 'Вход в Бургерную' });
});

module.exports = router;
