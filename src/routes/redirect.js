const express = require('express');
const { resolveUrl } = require('../services/urlService');

const router = express.Router();

router.get('/:code', (req, res) => {
  const { code } = req.params;

  if (!/^[0-9A-Za-z]{7}$/.test(code)) {
    return res.status(400).json({ error: 'Invalid short code format' });
  }

  const record = resolveUrl(code);

  if (!record) {
    return res.status(404).json({ error: 'Short URL not found or expired' });
  }

  return res.redirect(record.permanent ? 301 : 302, record.longUrl);
});

module.exports = router;
