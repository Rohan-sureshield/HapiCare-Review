import { metaFor } from '../../src/routing/meta';
import { JsonLd, toMetadata } from '../../src/next/metadata';
import { Solutions } from '../../src/next/client';

const meta = metaFor('/solutions');
export const metadata = toMetadata(meta);

export default function Page() {
  return (
    <>
      <JsonLd meta={meta} />
      <Solutions />
    </>
  );
}
