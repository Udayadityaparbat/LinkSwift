const { generateShortCode, hashUrl } = require('./encoder');
const repo  = require('../repository/urlRepository');
const cache = require('../cache/lruCache');

function normalizeUrl(rawUrl) {
  const url = new URL(rawUrl);
  url.hostname = url.hostname.toLowerCase();
  url.protocol = url.protocol.toLowerCase();
  return url.toString();
}

function shortenUrl(rawUrl, options = {}) {
  const normalized = normalizeUrl(rawUrl);
  const urlHash    = hashUrl(normalized);

  const existing = repo.findByHash(urlHash);
  if (existing) return existing;

  const shortCode = generateShortCode(normalized);
  const record = {
    shortCode,
    longUrl:   normalized,
    urlHash,
    permanent: options.permanent ?? false,
    expiresAt: options.ttlDays
      ? new Date(Date.now() + options.ttlDays * 86400000).toISOString()
      : null,
    createdAt: new Date().toISOString(),
    clicks:    0,
  };

  return repo.create(record);
}

function resolveUrl(shortCode) {
  const cached = cache.get(shortCode);
  if (cached) return cached;

  const record = repo.findByCode(shortCode);
  if (!record) return null;

  if (record.expiresAt && new Date(record.expiresAt) < new Date()) {
    repo.deleteByCode(shortCode);
    return null;
  }

  cache.set(shortCode, record);
  setImmediate(() => repo.incrementClicks(shortCode));

  return record;
}

module.exports = { shortenUrl, resolveUrl };
