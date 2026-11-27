import pg from 'pg';
import bcrypt from 'bcryptjs';
import { randomBytes } from 'node:crypto';
import { mkdir, open, unlink } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { portfolios } from './seed-catalog.mjs';
import { buildOperations } from './seed-operations.mjs';

const storage = process.env.FILE_STORAGE_DIR || fileURLToPath(new URL('../.files/', import.meta.url));
const databaseUrl = process.env.DATABASE_URL || 'postgresql://taskflow:taskflow_local_only@localhost:5432/taskflow';
const workspaceIds = portfolios.map(({ key }) => `atlas-row-${key}`);

// These names come from buildOperations. All values go through a parameterized insert.
async function insert(client, table, rows) {
  if (rows.length) {
    await client.query(`INSERT INTO ${table} SELECT * FROM jsonb_populate_recordset(NULL::${table}, $1::jsonb)`, [JSON.stringify(rows)]);
  }
}

async function seedDatabase() {
  const pool = new pg.Pool({ connectionString: databaseUrl });
  const filesWritten = [];
  let commitStarted = false;
  let client;
  try {
    client = await pool.connect();
    await client.query('BEGIN');
    await client.query('SELECT pg_advisory_xact_lock(882600381)');
    const existing = await client.query('SELECT id FROM workspaces WHERE id = ANY($1::text[])', [workspaceIds]);
    if (existing.rowCount) {
      if (existing.rowCount !== workspaceIds.length) throw new Error('Only part of Atlas & Row exists. Existing workspaces were preserved.');
      await client.query('ROLLBACK');
      console.log('Atlas & Row already exists. No records or files were changed.');
      return;
    }

    const password = process.env.TASKFLOW_SEED_PASSWORD;
    if (!password || Buffer.byteLength(password) < 12 || Buffer.byteLength(password) > 72) {
      throw new Error('Set TASKFLOW_SEED_PASSWORD to a unique local password of 12–72 bytes.');
    }
    const loginHash = await bcrypt.hash(password, 12);
    const unavailableHash = await bcrypt.hash(randomBytes(32).toString('hex'), 12);
    const { users, workspaces } = buildOperations(new Date(), loginHash, unavailableHash);
    await insert(client, 'users', users);
    await mkdir(storage, { recursive: true });
    const summary = [];
    for (const { rows, files } of workspaces) {
      for (const [table, records] of Object.entries(rows)) await insert(client, table, records);
      for (const file of files) {
        const filePath = path.join(storage, file.key);
        const output = await open(filePath, 'wx');
        filesWritten.push(filePath);
        try {
          await output.writeFile(file.bytes);
        } finally {
          await output.close();
        }
      }
      summary.push({
        workspace: rows.workspaces[0].name,
        people: rows.workspace_members.length,
        projects: rows.projects.length,
        tasks: rows.tasks.length,
        subtasks: rows.tasks.reduce((count, { data }) => count + data.subtasks.length, 0),
        comments: rows.tasks.reduce((count, { data }) => count + data.comments.length, 0),
        archived: rows.tasks.filter(({ data }) => data.archived).length,
        activities: rows.activities.length,
        attachments: rows.attachments.length,
        invitations: rows.invitations.length,
      });
    }
    commitStarted = true;
    await client.query('COMMIT');
    console.log(`Added ${users.length} synthetic people to PostgreSQL.`);
    console.table(summary);
  } catch (error) {
    await client?.query('ROLLBACK').catch(() => {});
    // A lost connection during COMMIT leaves its result uncertain. Retain the files in that case.
    if (!commitStarted) await Promise.allSettled(filesWritten.map((file) => unlink(file)));
    throw error;
  } finally {
    client?.release();
    await pool.end();
  }
}

try {
  await seedDatabase();
} catch (error) {
  console.error(`TaskFlow seed failed: ${error.message}`);
  process.exitCode = 1;
}
