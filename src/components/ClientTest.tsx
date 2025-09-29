'use client';

import { trpc } from '@/utils/trpcClient';

const ClientTest = () => {
  const t = trpc.example.ping.useQuery();

  if (t.isLoading) return <div>Loading...</div>;
  if (t.error) return <div>Error: {t.error.message}</div>;

  return <div>{t.data}</div>;
};

export default ClientTest;
