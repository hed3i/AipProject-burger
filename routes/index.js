var express = require('express');
var router = express.Router();
var User = require('../models/user').User; 

/* GET home page */
router.get('/', function(req, res, next) {
  res.render('index', { 
    title: 'Бургерная',
    counter: req.session.counter
  });
});

/* GET login/registration page */
router.get('/logreg', function(req, res, next) {
  res.render('logreg', { 
    title: 'Вход в Бургерную',
    error: null
  });
});

/* POST login/registration */
router.post('/logreg', async function(req, res, next) {
  var username = req.body.username;
  var password = req.body.password;

  try {
    var users = await User.find({ username: username });

    if (!users.length) {
      // Регистрация нового пользователя
      var user = new User({ username: username, password: password });
      await user.save();
      req.session.user_id = user._id;
      return res.redirect('/');
    } else {
      // Проверка пароля
      var foundUser = users[0];
      if (foundUser.checkPassword(password)) {
        req.session.user_id = foundUser._id;
        return res.redirect('/');
      } else {
        // Ошибка: неверный пароль
        return res.render('logreg', { 
          title: 'Вход в Бургерную',
          error: 'Неверный пароль',
          username: username // сохраняем введённое имя
        });
      }
    }
  } catch (err) {
    console.error('Ошибка аутентификации:', err);
    return res.render('logreg', { 
      title: 'Вход в Бургерную',
      error: 'Произошла ошибка. Попробуйте позже.',
      username: username
    });
  }
});

/* POST logout */
router.post('/logout', function(req, res, next) {
  req.session.destroy(function(err) {
    if (err) {
      return next(err);
    }
    // Перенаправляем на главную после уничтожения сессии
    res.redirect('/');
  });
});

module.exports = router;