import { router, publicProcedure } from '../trpc';

export const exampleRouter = router({
  ping: publicProcedure.query(() => 'pong'),
});
