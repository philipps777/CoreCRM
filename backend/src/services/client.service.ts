import type { Client, CreateClientInput, UpdateClientInput } from "../types/client.js";

let clients: Client[] = [
  { id: 1, name: "Ivan", email: "ivan@example.com" },
  { id: 2, name: "Anna", email: "anna@example.com" },
];

export const clientService = {
  getAll(): Client[] {
    return clients;
  },

  getById(id: number): Client | undefined {
    return clients.find((item) => item.id === id);
  },

  create(input: CreateClientInput): Client {
    const newClient: Client = {
      id: Date.now(),
      name: input.name.trim(),
      email: input.email.trim(),
    };

    clients.push(newClient);
    return newClient;
  },

  update(id: number, input: UpdateClientInput): Client | null {
    const client = clients.find((item) => item.id === id);
    if (!client) {
      return null;
    }

    if (input.name !== undefined) {
      client.name = input.name.trim();
    }

    if (input.email !== undefined) {
      client.email = input.email.trim();
    }

    return client;
  },

  remove(id: number): boolean {
    const index = clients.findIndex((item) => item.id === id);
    if (index === -1) {
      return false;
    }

    clients.splice(index, 1);
    return true;
  },
};