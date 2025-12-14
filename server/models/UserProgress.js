const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');


const UserProgress = sequelize.define('UserProgress', {
  userId: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  lessons: {
    type: DataTypes.JSONB, // хранение массива уроков как JSON
    allowNull: true
  }
}, {
  tableName: 'user_progress',
  timestamps: true // автоматически добавит createdAt/updatedAt
});

module.exports = UserProgress;