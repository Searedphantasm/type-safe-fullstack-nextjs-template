import { appRouter } from './routers/_app';
import { createContext } from './trpc-context';

export async function getCaller() {
  const ctx = await createContext();
  return appRouter.createCaller(ctx);
}
