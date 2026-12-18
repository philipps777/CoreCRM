import type { Client, CreateClientInput, UpdateClientInput } from "../types/client.js";
import { prisma } from "../lib/prisma.js";

export const clientService = {
  async getAll(): Promise<Client[]> {
    return prisma.client.findMany({
      orderBy: { id: "asc" },
    });
  },

  async getById(id: number): Promise<Client | null> {
    return prisma.client.findUnique({
      where: { id },
    });
  },

  async create(input: CreateClientInput): Promise<Client> {
    return prisma.client.create({
      data: {
        name: input.name.trim(),
        email: input.email.trim(),
      },
    });
  },

  async update(id: number, input: UpdateClientInput): Promise<Client | null> {
    const client = await prisma.client.findUnique({
      where: { id },
    });

    if (!client) {
      return null;
    }

    return prisma.client.update({
      where: { id },
      data: {
        ...(input.name !== undefined ? { name: input.name.trim() } : {}),
        ...(input.email !== undefined ? { email: input.email.trim() } : {}),
      },
    });
  },

  async remove(id: number): Promise<boolean> {
    const result = await prisma.client.deleteMany({
      where: { id },
    });

    return result.count > 0;
  },
};