import { Router } from "express";
import { z } from "zod";
import {
  createRegistration,
  listRegistrations,
} from "../repositories/registrationsRepo";
import { config } from "../config";

const router = Router();

const createRegistrationSchema = z.object({
  eventId: z.number().int().positive(),
  email: z.string().email(),
  name: z.string().min(2),
});

router.post("/", async (req, res, next) => {
  try {
    const { eventId, email, name } = createRegistrationSchema.parse(req.body);
    const reg = await createRegistration(eventId, email, name);
    res.status(201).json(reg);
  } catch (err) {
    next(err);
  }
});

router.get("/event/:id", async (req, res, next) => {
  try {
    const apiKey = req.get("X-API-Key");
    if (apiKey !== config.adminApiKey)
      return res.status(401).json({ message: "Unauthorized" });

    const id = parseInt(req.params.id, 10);
    const regs = await listRegistrations(id);
    res.json({ items: regs });
  } catch (err) {
    next(err);
  }
});

export default router;
