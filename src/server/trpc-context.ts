import dbClient from '../db/client';

export async function createContext() {
  return { dbClient };
}

export type Context = Awaited<ReturnType<typeof createContext>>;