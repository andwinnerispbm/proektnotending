const { Sequelize } = require('sequelize');


const sequelize = new Sequelize(
  'eduplatform',        // имя БД
  'eduuser',           // пользователь
  'postgres',     // пароль
  {
    host: 'localhost',
    port: 5432,
    dialect: 'postgres',
    logging: false // отключить логи SQL‑запросов
  }
);

module.exports = sequelize;