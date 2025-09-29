import { Router } from "express";
import { z } from "zod";
import {
  createEvent,
  getEventById,
  listEvents,
} from "../repositories/eventsRepo";
import { redis } from "../redis";

const router = Router();

const createEventSchema = z.object({
  title: z.string().min(2),
  startsAt: z.string().datetime(),
  venue: z.string().min(2),
});

router.post("/", async (req, res, next) => {
  try {
    const { title, startsAt, venue } = createEventSchema.parse(req.body);
    const event = await createEvent(title, startsAt, venue);
    await redis.del(`event:${event.id}`); // invalider cache s’il existait
    res.status(201).json(event);
  } catch (err) {
    next(err);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const search = (req.query.search as string) || undefined;
    const limit = parseInt((req.query.limit as string) || "20", 10);
    const offset = parseInt((req.query.offset as string) || "0", 10);
    const events = await listEvents(search, limit, offset);
    res.json({ items: events, limit, offset });
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const cacheKey = `event:${id}`;
    const cached = await redis.get(cacheKey);
    if (cached) return res.json(JSON.parse(cached));

    const event = await getEventById(id);
    if (!event) return res.status(404).json({ message: "Not found" });

    await redis.set(cacheKey, JSON.stringify(event), "EX", 60);
    res.json(event);
  } catch (err) {
    next(err);
  }
});

export default router;
