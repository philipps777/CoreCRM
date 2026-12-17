import type { Request, Response } from "express";
import { clientService } from "../services/client.service.js";

function parseId(rawId: string | undefined): number | null {
  if (!rawId) return null;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

export const clientController = {
  getAll(_req: Request, res: Response) {
    const data = clientService.getAll();
    res.status(200).json(data);
  },

  getById(req: Request, res: Response) {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.status(400).json({ message: "Invalid client id" });
    }

    const client = clientService.getById(id);
    if (!client) {
      return res.status(404).json({ message: "Client not found" });
    }

    return res.status(200).json(client);
  },

  create(req: Request, res: Response) {
    const { name, email } = (req.body ?? {}) as { name?: unknown; email?: unknown };

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      !name.trim() ||
      !email.trim()
    ) {
      return res.status(400).json({
        message: "Name and email are required",
      });
    }

    const created = clientService.create({ name, email });
    return res.status(201).json(created);
  },

  update(req: Request, res: Response) {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.status(400).json({ message: "Invalid client id" });
    }

    const { name, email } = (req.body ?? {}) as { name?: unknown; email?: unknown };

    if (name !== undefined && (typeof name !== "string" || !name.trim())) {
      return res.status(400).json({ message: "Name must be a non-empty string" });
    }

    if (email !== undefined && (typeof email !== "string" || !email.trim())) {
      return res.status(400).json({ message: "Email must be a non-empty string" });
    }

    if (name === undefined && email === undefined) {
      return res.status(400).json({ message: "Nothing to update" });
    }

    const updated = clientService.update(id, {
      ...(name !== undefined ? { name } : {}),
      ...(email !== undefined ? { email } : {}),
    });

    if (!updated) {
      return res.status(404).json({ message: "Client not found" });
    }

    return res.status(200).json(updated);
  },

  remove(req: Request, res: Response) {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.status(400).json({ message: "Invalid client id" });
    }

    const deleted = clientService.remove(id);
    if (!deleted) {
      return res.status(404).json({ message: "Client not found" });
    }

    return res.status(204).send();
  },
};