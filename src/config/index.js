const path = require('path');
require('dotenv').config();

module.exports = {
  PORT:      process.env.PORT     || 3000,
  BASE_URL:  process.env.BASE_URL || 'http://localhost:3000',
  NODE_ENV:  process.env.NODE_ENV || 'development',
  DATA_FILE: path.resolve(process.env.DATA_FILE || 'data/urls.json'),
};
