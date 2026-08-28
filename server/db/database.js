const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, 'portfolio.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to SQLite database:', err.message);
  } else {
    console.log('Connected to SQLite portfolio database at:', dbPath);
  }
});

// Promisified query helper methods
const query = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

const get = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

const run = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
};

// Initialize tables
const initDB = async () => {
  try {
    await run(`
      CREATE TABLE IF NOT EXISTS profile (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        title TEXT NOT NULL,
        headline TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        location TEXT NOT NULL,
        cgpa TEXT NOT NULL,
        github_url TEXT NOT NULL,
        linkedin_url TEXT NOT NULL,
        summary TEXT NOT NULL,
        bio TEXT NOT NULL
      )
    `);

    await run(`
      CREATE TABLE IF NOT EXISTS skills (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        category TEXT NOT NULL,
        name TEXT NOT NULL,
        proficiency INTEGER DEFAULT 90,
        icon TEXT,
        tags TEXT
      )
    `);

    await run(`
      CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        tagline TEXT NOT NULL,
        tech_stack TEXT NOT NULL,
        description TEXT NOT NULL,
        architecture TEXT NOT NULL,
        highlights TEXT NOT NULL,
        github_url TEXT,
        live_url TEXT,
        featured INTEGER DEFAULT 1,
        created_order INTEGER DEFAULT 0
      )
    `);

    await run(`
      CREATE TABLE IF NOT EXISTS experiences (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        role TEXT NOT NULL,
        company TEXT NOT NULL,
        type TEXT NOT NULL,
        duration TEXT NOT NULL,
        start_date TEXT,
        end_date TEXT,
        location TEXT NOT NULL,
        description TEXT NOT NULL,
        highlights TEXT NOT NULL,
        skills_used TEXT NOT NULL,
        link TEXT,
        proof_label TEXT
      )
    `);

    await run(`
      CREATE TABLE IF NOT EXISTS education (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        degree TEXT NOT NULL,
        institution TEXT NOT NULL,
        duration TEXT NOT NULL,
        score TEXT,
        details TEXT NOT NULL
      )
    `);

    await run(`
      CREATE TABLE IF NOT EXISTS achievements (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        rank_badge TEXT NOT NULL,
        event_name TEXT NOT NULL,
        description TEXT NOT NULL,
        domain TEXT NOT NULL,
        link TEXT
      )
    `);

    await run(`
      CREATE TABLE IF NOT EXISTS certifications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        issuer TEXT NOT NULL,
        description TEXT NOT NULL,
        badge_name TEXT NOT NULL,
        link TEXT
      )
    `);

    await run(`
      CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        is_read INTEGER DEFAULT 0
      )
    `);

    await run(`
      CREATE TABLE IF NOT EXISTS visitor_analytics (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        page TEXT DEFAULT 'home',
        ip_hash TEXT,
        user_agent TEXT,
        visited_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('All database tables initialized successfully.');
  } catch (error) {
    console.error('Error creating database tables:', error);
  }
};

module.exports = {
  db,
  query,
  get,
  run,
  initDB
};
