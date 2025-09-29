import { query } from "../db";
import type { Registration } from "../types";

export async function createRegistration(
  eventId: number,
  email: string,
  name: string
): Promise<Registration> {
  const rows = await query<Registration>(
    `INSERT INTO registrations (event_id, email, name)
VALUES ($1, $2, $3)
RETURNING *`,
    [eventId, email, name]
  );
  return rows[0];
}

export async function listRegistrations(
  eventId: number
): Promise<Registration[]> {
  return query<Registration>(
    `SELECT * FROM registrations WHERE event_id = $1 ORDER BY created_at DESC`,
    [eventId]
  );
}
