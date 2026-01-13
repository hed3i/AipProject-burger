var Burger = require("../models/burger").Burger;

module.exports = async function(req, res, next) {
  res.locals.nav = [];

  try {
    var menu = await Burger.find({}, { _id: 0, title: 1, nick: 1 });
    console.log('Меню загружено:', menu);

    if (menu.length > 0) {
      res.locals.nav = menu;
    }
  } catch (err) {
    console.error('Ошибка загрузки меню:', err);
  }

  next();
};