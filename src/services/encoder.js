const crypto = require('crypto');

const ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const BASE = BigInt(ALPHABET.length); // 62
const CODE_LENGTH = 7;

function hexToBase62(hex) {
  let num = BigInt('0x' + hex);
  let result = '';

  while (result.length < CODE_LENGTH) {
    result = ALPHABET[Number(num % BASE)] + result;
    num = num / BASE;
  }

  return result.slice(-CODE_LENGTH);
}

function generateShortCode(normalizedUrl) {
  const hash = crypto
    .createHash('sha256')
    .update(normalizedUrl)
    .digest('hex')
    .slice(0, 20); // 80 bits — plenty for 7 Base62 chars

  return hexToBase62(hash);
}

function hashUrl(normalizedUrl) {
  return crypto.createHash('sha256').update(normalizedUrl).digest('hex');
}

module.exports = { generateShortCode, hashUrl };
