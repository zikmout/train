import { query } from "../db";
import type { Event } from "../types";

export async function createEvent(
  title: string,
  startsAt: string,
  venue: string
): Promise<Event> {
  const rows = await query<Event>(
    `INSERT INTO events (title, starts_at, venue)
         VALUES ($1, $2, $3)
         RETURNING *`,
    [title, startsAt, venue]
  );
  return rows[0];
}

export async function listEvents(
  search: string | undefined,
  limit = 20,
  offset = 0
): Promise<Event[]> {
  if (search) {
    return query<Event>(
      `SELECT * FROM events
WHERE title ILIKE '%' || $1 || '%'
ORDER BY starts_at DESC
LIMIT $2 OFFSET $3`,
      [search, limit, offset]
    );
  }
  return query<Event>(
    `SELECT * FROM events
ORDER BY starts_at DESC
LIMIT $1 OFFSET $2`,
    [limit, offset]
  );
}

export async function getEventById(id: number): Promise<Event | undefined> {
  const rows = await query<Event>(`SELECT * FROM events WHERE id = $1`, [id]);
  return rows[0];
}
