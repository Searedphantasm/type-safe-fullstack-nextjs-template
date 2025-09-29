import ClientTest from '@/components/ClientTest';
import { getCaller } from '@/server/caller';

export default async function Home() {
  const caller = await getCaller();
  const ping = await caller.example.ping();

  return <main className="container mx-auto">
    <p>
      Server: {ping}
    </p>
    <div>
      Client: <ClientTest />
    </div>
  </main>;
}
