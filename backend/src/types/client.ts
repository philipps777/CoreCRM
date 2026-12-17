export interface Client {
  id: number;
  name: string;
  email: string;
}

export interface CreateClientInput {
  name: string;
  email: string;
}

export interface UpdateClientInput {
  name?: string;
  email?: string;
}