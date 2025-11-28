const { Low } = require('lowdb');
const { JSONFile } = require('lowdb/node');
const path = require('path');

// path to db.json
const file = path.join(__dirname, 'db', 'db.json');
const adapter = new JSONFile(file);

// default data to prevent "missing default data"
const defaultData = { users: [], sessions: {}, messages: [] };

// create Low instance with default data
const db = new Low(adapter, defaultData);

// initialize DB
async function initDB() {
  await db.read();        // read existing JSON
  db.data ||= defaultData; // fallback if empty
  await db.write();       // ensure file exists
}

module.exports = { db, initDB };
