CREATE TABLE inquiries (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  course TEXT NOT NULL CHECK (course IN ('ba', 'qa', 'help')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
