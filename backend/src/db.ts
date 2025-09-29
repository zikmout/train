import { Pool, QueryResultRow } from "pg";
import { config } from "./config";

export const pool = new Pool({ connectionString: config.dbUrl });

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
) {
  const res = await pool.query<T>(text, params as any);
  return res.rows;
}
