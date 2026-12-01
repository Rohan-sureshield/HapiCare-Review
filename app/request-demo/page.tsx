import { metaFor } from '../../src/routing/meta';
import { JsonLd, toMetadata } from '../../src/next/metadata';
import { RequestDemo } from '../../src/next/client';

const meta = metaFor('/request-demo');
export const metadata = toMetadata(meta);

export default function Page() {
  return (
    <>
      <JsonLd meta={meta} />
      <RequestDemo />
    </>
  );
}
