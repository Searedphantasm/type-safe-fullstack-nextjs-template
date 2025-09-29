import { appRouter } from '@/server/routers/_app';
import { createContext } from '@/server/trpc-context';
import { fetchRequestHandler } from '@trpc/server/adapters/fetch';
import type { NextRequest } from 'next/server';

const handler = async (req: NextRequest) => {
  return fetchRequestHandler({
    endpoint: '/api/trpc',
    req,
    router: appRouter,
    createContext,
    onError() {
      console.error('tRPC error on');
    },
  });
};

export { handler as GET, handler as POST };

export const dynamic = 'force-dynamic';
