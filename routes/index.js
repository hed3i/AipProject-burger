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
  res.render('logreg', { title: 'Вход в Бургерную' });
});

/* POST login/registration */
router.post('/logreg', async function(req, res, next) {
  var username = req.body.username;
  var password = req.body.password;

  console.log('Попытка входа:', username);

  try {
    var users = await User.find({ username: username });

    if (!users.length) {
      // Регистрация нового пользователя
      var user = new User({ username: username, password: password });
      await user.save();
      req.session.user_id = user._id;
      console.log('✅ Новый пользователь создан:', username);
      return res.redirect('/');
    } else {
      // Проверка пароля
      var foundUser = users[0];
      if (foundUser.checkPassword(password)) {
        req.session.user_id = foundUser._id;
        console.log('✅ Успешный вход:', username);
        return res.redirect('/');
      } else {
        console.log('❌ Неверный пароль для:', username);
        // Пока просто возвращаем на форму
        return res.render('logreg', { 
          title: 'Вход в Бургерную',
          error: 'Неверный пароль'
        });
      }
    }
  } catch (err) {
    console.error('Ошибка аутентификации:', err);
    return res.render('logreg', { 
      title: 'Вход в Бургерную',
      error: 'Произошла ошибка. Попробуйте позже.'
    });
  }
});

module.exports = router;