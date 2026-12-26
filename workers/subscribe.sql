CREATE TABLE IF NOT EXISTS subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  source TEXT NOT NULL,                       -- which tool the sign-up came from
  consent TEXT NOT NULL,                      -- the wording they agreed to
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
