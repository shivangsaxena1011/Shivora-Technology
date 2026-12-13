-- Migration 0001: Project Inquiries table for SHIVORA Technologies
CREATE TABLE IF NOT EXISTS project_inquiries (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  business_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  business_type TEXT NOT NULL,
  required_service TEXT NOT NULL,
  project_description TEXT NOT NULL,
  expected_timeline TEXT NOT NULL,
  approximate_budget TEXT,
  reference_website TEXT,
  ip_hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'received',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_inquiries_created_at
  ON project_inquiries (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_inquiries_ip_hash_created
  ON project_inquiries (ip_hash, created_at DESC);
