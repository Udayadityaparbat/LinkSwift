const limits = new Map();

const WINDOW_MS   = 60 * 1000; // 1 minute
const MAX_REQUESTS = 30;

function rateLimiter(req, res, next) {
  const key   = req.ip;
  const now   = Date.now();
  const entry = limits.get(key);

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    limits.set(key, { count: 1, windowStart: now });
    return next();
  }

  if (entry.count >= MAX_REQUESTS) {
    return res.status(429).json({ error: 'Rate limit exceeded. Try again later.' });
  }

  entry.count++;
  next();
}

setInterval(() => {
  const now = Date.now();
  for (const [key, val] of limits.entries()) {
    if (now - val.windowStart > WINDOW_MS * 2) limits.delete(key);
  }
}, 5 * 60 * 1000);

module.exports = rateLimiter;
