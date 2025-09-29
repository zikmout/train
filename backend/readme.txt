POST /api/events avec { title, startsAt, venue }
GET /api/events?search=&limit=&offset= ( filtre via search, pagination limit/offset)
GET /api/events/:id (avec cache Redis 60s - Utiliser Redis avant la base, cléevent:{id})
POST /api/registration ({eventId, email, name})
GET /api/events/:id/registrations (protection simple par header X-API-Key: <ADMIN_API_KEY>)

