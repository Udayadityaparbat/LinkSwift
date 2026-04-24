const fs   = require('fs');
const path = require('path');
const config = require('../config');

const DATA_FILE = config.DATA_FILE; // e.g. path.resolve('data/urls.json')

// Primary store: two indexes, O(1) on both axes
const byCode = new Map(); // shortCode → record
const byHash = new Map(); // urlHash   → record

function load() {
  if (!fs.existsSync(DATA_FILE)) return;
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  const records = JSON.parse(raw || '[]');
  for (const rec of records) {
    byCode.set(rec.shortCode, rec);
    byHash.set(rec.urlHash,   rec);
  }
  console.log(`Loaded ${records.length} URL(s) from disk`);
}

function persist() {
  const records = [...byCode.values()];
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFile(DATA_FILE, JSON.stringify(records, null, 2), () => {});
}

function findByHash(urlHash) {
  return byHash.get(urlHash) ?? null;
}

function findByCode(shortCode) {
  return byCode.get(shortCode) ?? null;
}

function create(record) {
  // Guard: another concurrent call may have already inserted this hash
  if (byHash.has(record.urlHash)) return byHash.get(record.urlHash);

  byCode.set(record.shortCode, record);
  byHash.set(record.urlHash,   record);
  persist(); // fire-and-forget
  return record;
}

function incrementClicks(shortCode) {
  const rec = byCode.get(shortCode);
  if (rec) {
    rec.clicks++;
    persist(); // fire-and-forget
  }
}

function deleteByCode(shortCode) {
  const rec = byCode.get(shortCode);
  if (rec) {
    byCode.delete(shortCode);
    byHash.delete(rec.urlHash);
    persist();
  }
}

module.exports = { load, findByHash, findByCode, create, incrementClicks, deleteByCode };
