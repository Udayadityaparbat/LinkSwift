const express = require('express');
const { body, validationResult } = require('express-validator');
const { shortenUrl } = require('../services/urlService');
const config = require('../config');

const router = express.Router();

const validate = [
  body('url')
    .isURL({ protocols: ['http', 'https'], require_protocol: true })
    .withMessage('Only http:// and https:// URLs are accepted'),
  body('ttlDays').optional().isInt({ min: 1, max: 3650 }),
  body('permanent').optional().isBoolean(),
];

router.post('/', validate, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  const { url, ttlDays, permanent } = req.body;
  const record = shortenUrl(url, { ttlDays, permanent });

  return res.status(201).json({
    shortCode: record.shortCode,
    shortUrl:  `${config.BASE_URL}/${record.shortCode}`,
    longUrl:   record.longUrl,
    expiresAt: record.expiresAt,
  });
});

module.exports = router;
