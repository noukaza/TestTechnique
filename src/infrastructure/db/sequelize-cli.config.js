
require('dotenv').config();

const baseConfig = {
  dialect: 'mysql',
  host: process.env.MYSQL_HOST || 'localhost',
  port: parseInt(process.env.MYSQL_PORT || '3306', 10),
  username: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  logging: false,
};

module.exports = {
  development: {
    ...baseConfig,
    database: process.env.MYSQL_DATABASE || 'newsdb',
  },

};