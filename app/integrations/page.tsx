import { metaFor } from '../../src/routing/meta';
import { JsonLd, toMetadata } from '../../src/next/metadata';
import { Integrations } from '../../src/next/client';

const meta = metaFor('/integrations');
export const metadata = toMetadata(meta);

export default function Page() {
  return (
    <>
      <JsonLd meta={meta} />
      <Integrations />
    </>
  );
}
