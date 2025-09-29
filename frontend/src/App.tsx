import React, { useEffect, useMemo, useState } from "react";

type Event = {
  id: number;
  title: string;
  starts_at: string;
  venue: string;
};

type Registration = {
  id: number;
  event_id: number;
  email: string;
  name: string;
};

export default function App() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({ title: "", startsAt: "", venue: "" });
  const [search, setSearch] = useState("");

  const upcoming = useMemo(
    () =>
      [...events].sort(
        (a, b) =>
          new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime()
      ),
    [events]
  );

  async function loadEvents(q = "") {
    try {
      setLoading(true);
      setError(null);
      const url = q
        ? `/api/events?search=${encodeURIComponent(q)}`
        : "/api/events";
      const res = await fetch(url);
      const data = await res.json();
      setEvents(data.items ?? []);
    } catch (e: any) {
      setError(e.message || "Erreur");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEvents();
  }, []);

  async function createEvent(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.ok) {
      alert("Erreur de création");
      return;
    }
    setForm({ title: "", startsAt: "", venue: "" });
    loadEvents(search);
  }

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "24px auto",
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      <h1>🎪 Events</h1>

      <section
        style={{ display: "grid", gap: 12, gridTemplateColumns: "1fr 1fr" }}
      >
        <form
          onSubmit={createEvent}
          style={{ border: "1px solid #eee", padding: 16, borderRadius: 8 }}
        >
          <h2>Créer un évènement</h2>
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            required
            style={{ width: "100%", padding: 8, marginBottom: 8 }}
          />
          <input
            type="datetime-local"
            value={form.startsAt}
            onChange={(e) =>
              setForm((f) => ({ ...f, startsAt: e.target.value }))
            }
            required
            style={{ width: "100%", padding: 8, marginBottom: 8 }}
          />
          <input
            placeholder="Venue"
            value={form.venue}
            onChange={(e) => setForm((f) => ({ ...f, venue: e.target.value }))}
            required
            style={{ width: "100%", padding: 8, marginBottom: 8 }}
          />
          <button type="submit">Créer</button>
        </form>

        <div style={{ border: "1px solid #eee", padding: 16, borderRadius: 8 }}>
          <h2>Recherche</h2>
          <input
            placeholder="Search by title"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: "100%", padding: 8, marginBottom: 8 }}
          />
          <button onClick={() => loadEvents(search)}>Rechercher</button>
        </div>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Liste</h2>
        {loading && <p>Loading…</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {!loading && upcoming.length === 0 && <p>Aucun évènement</p>}
        <ul>
          {upcoming.map((ev) => (
            <li
              key={ev.id}
              style={{ padding: 8, borderBottom: "1px solid #eee" }}
            >
              <strong>{ev.title}</strong> —{" "}
              {new Date(ev.starts_at).toLocaleString()} @ {ev.venue}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
