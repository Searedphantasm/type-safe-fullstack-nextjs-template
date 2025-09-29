import { initTRPC } from '@trpc/server';
import superjson from 'superjson';
import { tr } from 'zod/locales';
import type { Context } from './trpc-context';

const t = initTRPC.context<Context>().create({
  transformer: superjson,
});

export const router = t.router;
export const publicProcedure = t.procedure;
