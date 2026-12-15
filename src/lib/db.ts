import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { getCloudflareContext } from "@opennextjs/cloudflare";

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

interface SqliteStatement {
  run(...params: Array<string | number | null>): unknown;
  get(...params: Array<string | number | null>): unknown;
  all(...params: Array<string | number | null>): unknown[];
}

interface SqliteDb {
  exec(sql: string): void;
  prepare(sql: string): SqliteStatement;
}

const globalForDb = globalThis as unknown as {
  __shivoraDb?: SqliteDb;
  __shivoraD1Ready?: boolean;
};

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS project_inquiries (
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
  )`,
  `CREATE INDEX IF NOT EXISTS idx_inquiries_created_at
    ON project_inquiries (created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS idx_inquiries_ip_hash_created
    ON project_inquiries (ip_hash, created_at DESC)`,
];

export class DatabaseNotConfiguredError extends Error {
  constructor(message = "Cloudflare D1 binding 'DB' is not configured on this Worker.") {
    super(message);
    this.name = "DatabaseNotConfiguredError";
  }
}

export async function getRuntimeEnv(): Promise<CloudflareEnv> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    if (ctx?.env) {
      return ctx.env as CloudflareEnv;
    }
  } catch {
    // Running outside Cloudflare Workers context
  }
  return {};
}

async function isInsideCloudflareWorker(): Promise<boolean> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    if (ctx && ctx.env) return true;
  } catch {
    // Not in Cloudflare Workers context
  }
  return (
    typeof navigator !== "undefined" &&
    navigator.userAgent === "Cloudflare-Workers"
  );
}

async function getD1(): Promise<D1Database | null> {
  const env = await getRuntimeEnv();
  if (!env.DB) return null;

  if (!globalForDb.__shivoraD1Ready) {
    for (const sql of SCHEMA_STATEMENTS) {
      await env.DB.prepare(sql).run();
    }
    globalForDb.__shivoraD1Ready = true;
  }

  return env.DB;
}

function getLocalDatabasePath(): string {
  const configured = process.env.DATABASE_PATH?.trim();
  if (configured) {
    return path.isAbsolute(configured)
      ? configured
      : path.resolve(/*turbopackIgnore: true*/ process.cwd(), configured);
  }
  return path.join(process.cwd(), "data", "shivora.db");
}

async function getLocalSqlite(): Promise<SqliteDb> {
  if (await isInsideCloudflareWorker()) {
    throw new DatabaseNotConfiguredError();
  }

  if (globalForDb.__shivoraDb) {
    return globalForDb.__shivoraDb;
  }

  const dbPath = getLocalDatabasePath();
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });

  const sqliteSpec = "node:" + "sqlite";
  const sqliteModule = (await import(
    /* webpackIgnore: true */ sqliteSpec
  )) as {
    DatabaseSync: new (location: string) => SqliteDb;
  };

  const db = new sqliteModule.DatabaseSync(dbPath);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA busy_timeout = 5000;");

  for (const sql of SCHEMA_STATEMENTS) {
    db.exec(sql);
  }

  globalForDb.__shivoraDb = db;
  return db;
}

export async function hashClientIp(ip: string): Promise<string> {
  const env = await getRuntimeEnv();
  const salt =
    env.ADMIN_API_KEY || process.env.ADMIN_API_KEY || "shivora-rate-limit";
  return crypto
    .createHash("sha256")
    .update(`${salt}:${ip}`)
    .digest("hex")
    .slice(0, 24);
}

function generateReferenceId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `SHV-${datePart}-${randomPart}`;
}

export async function countRecentSubmissionsByIpHash(
  ipHash: string,
  windowMs: number
): Promise<number> {
  const cutoffIso = new Date(Date.now() - windowMs).toISOString();
  const d1 = await getD1();

  if (d1) {
    const row = await d1
      .prepare(
        "SELECT COUNT(*) as total FROM project_inquiries WHERE ip_hash = ? AND created_at >= ?"
      )
      .bind(ipHash, cutoffIso)
      .first<{ total: number }>();
    return Number(row?.total ?? 0);
  }

  const db = await getLocalSqlite();
  const row = db
    .prepare(
      "SELECT COUNT(*) as total FROM project_inquiries WHERE ip_hash = ? AND created_at >= ?"
    )
    .get(ipHash, cutoffIso) as { total: number } | undefined;
  return Number(row?.total ?? 0);
}

export async function insertProjectInquiry(data: NewInquiryData): Promise<{
  referenceId: string;
  createdAt: string;
}> {
  const referenceId = generateReferenceId();
  const createdAt = new Date().toISOString();
  const sql = `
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
  `;

  const params = [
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
    createdAt,
  ];

  const d1 = await getD1();
  if (d1) {
    await d1
      .prepare(sql)
      .bind(...params)
      .run();
    return { referenceId, createdAt };
  }

  const db = await getLocalSqlite();
  db.prepare(sql).run(...params);
  return { referenceId, createdAt };
}

export async function listProjectInquiries(
  limit = 50
): Promise<StoredInquiryRecord[]> {
  const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 200);
  const sql = `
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
  `;

  const d1 = await getD1();
  if (d1) {
    const result = await d1
      .prepare(sql)
      .bind(safeLimit)
      .all<StoredInquiryRecord>();
    return result.results ?? [];
  }

  const db = await getLocalSqlite();
  return db.prepare(sql).all(safeLimit) as StoredInquiryRecord[];
}

export async function checkDatabaseHealth(): Promise<{
  ok: boolean;
  engine: "d1" | "sqlite" | "d1-unbound";
}> {
  const d1 = await getD1();
  if (d1) {
    const row = await d1.prepare("SELECT 1 as ok").first<{ ok: number }>();
    return { ok: row?.ok === 1, engine: "d1" };
  }

  if (await isInsideCloudflareWorker()) {
    return { ok: false, engine: "d1-unbound" };
  }

  const db = await getLocalSqlite();
  const row = db.prepare("SELECT 1 as ok").get() as { ok: number } | undefined;
  return { ok: row?.ok === 1, engine: "sqlite" };
}
