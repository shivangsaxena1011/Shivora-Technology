import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";

export interface StoredInquiryRecord {
  id: string;
  full_name: string;
  business_name: string;
  email: string;
  phone: string;
  business_type: string;
  required_service: string;
  project_description: string;
  expected_timeline: string;
  approximate_budget: string | null;
  reference_website: string | null;
  ip_hash: string;
  status: string;
  created_at: string;
}

export interface NewInquiryData {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  businessType: string;
  requiredService: string;
  projectDescription: string;
  expectedTimeline: string;
  approximateBudget?: string;
  referenceWebsite?: string;
  ipHash: string;
}

const globalForDb = globalThis as unknown as {
  __shivoraDb?: DatabaseSync;
};

function getDatabasePath(): string {
  const configured = process.env.DATABASE_PATH?.trim();
  if (configured) {
    return path.isAbsolute(configured)
      ? configured
      : path.resolve(/*turbopackIgnore: true*/ process.cwd(), configured);
  }
  return path.join(process.cwd(), "data", "shivora.db");
}

function getDb(): DatabaseSync {
  if (globalForDb.__shivoraDb) {
    return globalForDb.__shivoraDb;
  }

  const dbPath = getDatabasePath();
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });

  const db = new DatabaseSync(dbPath);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA busy_timeout = 5000;");

  db.exec(`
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
  `);

  globalForDb.__shivoraDb = db;
  return db;
}

export function hashClientIp(ip: string): string {
  const salt = process.env.ADMIN_API_KEY || "shivora-rate-limit";
  return crypto.createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 24);
}

function generateReferenceId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `SHV-${datePart}-${randomPart}`;
}

export function countRecentSubmissionsByIpHash(
  ipHash: string,
  windowMs: number
): number {
  const db = getDb();
  const cutoffIso = new Date(Date.now() - windowMs).toISOString();
  const stmt = db.prepare(
    "SELECT COUNT(*) as total FROM project_inquiries WHERE ip_hash = ? AND created_at >= ?"
  );
  const row = stmt.get(ipHash, cutoffIso) as { total: number } | undefined;
  return row?.total ?? 0;
}

export function insertProjectInquiry(data: NewInquiryData): {
  referenceId: string;
  createdAt: string;
} {
  const db = getDb();
  const referenceId = generateReferenceId();
  const createdAt = new Date().toISOString();

  const stmt = db.prepare(`
    INSERT INTO project_inquiries (
      id,
      full_name,
      business_name,
      email,
      phone,
      business_type,
      required_service,
      project_description,
      expected_timeline,
      approximate_budget,
      reference_website,
      ip_hash,
      status,
      created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'received', ?)
  `);

  stmt.run(
    referenceId,
    data.fullName,
    data.businessName,
    data.email,
    data.phone,
    data.businessType,
    data.requiredService,
    data.projectDescription,
    data.expectedTimeline,
    data.approximateBudget || null,
    data.referenceWebsite || null,
    data.ipHash,
    createdAt
  );

  return { referenceId, createdAt };
}

export function listProjectInquiries(limit = 50): StoredInquiryRecord[] {
  const db = getDb();
  const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 200);
  const stmt = db.prepare(`
    SELECT
      id,
      full_name,
      business_name,
      email,
      phone,
      business_type,
      required_service,
      project_description,
      expected_timeline,
      approximate_budget,
      reference_website,
      ip_hash,
      status,
      created_at
    FROM project_inquiries
    ORDER BY created_at DESC
    LIMIT ?
  `);
  return stmt.all(safeLimit) as unknown as StoredInquiryRecord[];
}

export function checkDatabaseHealth(): boolean {
  const db = getDb();
  const row = db.prepare("SELECT 1 as ok").get() as { ok: number } | undefined;
  return row?.ok === 1;
}
