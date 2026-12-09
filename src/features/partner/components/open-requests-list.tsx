import { usePartnerText } from '../partner-text';
import type { OpenRequest } from '../open-requests';
import { AutoRefresh } from './auto-refresh';
import { OpenRequestItem } from './open-request-item';

export function OpenRequestsList({ requests }: { requests: OpenRequest[] }) {
  const text = usePartnerText().open;

  return (
    <section className="flex flex-col gap-3">
      <AutoRefresh />
      <h2 className="text-xl">{text.title}</h2>
      {requests.length === 0 ? (
        <p className="text-muted-foreground">{text.empty}</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {requests.map((request) => (
            <OpenRequestItem key={request.id} request={request} />
          ))}
        </ul>
      )}
    </section>
  );
}
