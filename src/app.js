const express     = require('express');
const helmet      = require('helmet');
const rateLimiter = require('./middleware/rateLimiter');
const shortenRoute  = require('./routes/shorten');
const redirectRoute = require('./routes/redirect');

const app = express();

app.use(helmet());
app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));

const path = require('path');
app.use(express.static(path.join(__dirname, '../public')));

app.use('/shorten', rateLimiter);
app.use('/shorten', shortenRoute);
app.use('/', redirectRoute);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
