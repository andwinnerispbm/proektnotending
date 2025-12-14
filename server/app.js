const sequelize = require('./config/database');
const UserProgress = require('./models/UserProgress');


// Синхронизация моделей с БД (создаст таблицы, если их нет)
sequelize.sync({ force: false }) // force: false — не пересоздавать таблицы
  .then(() => {
    console.log('Таблицы синхронизированы');
  })
  .catch(err => {
    console.error('Ошибка синхронизации:', err);
  });