const app  = require('./src/app');
const repo = require('./src/repository/urlRepository');
const config = require('./src/config');

// Load persisted URLs into memory before accepting traffic
repo.load();

app.listen(config.PORT, () => {
  console.log(`URL Shortener running → http://localhost:${config.PORT}`);
});
