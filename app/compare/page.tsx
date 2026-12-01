import { metaFor } from '../../src/routing/meta';
import { JsonLd, toMetadata } from '../../src/next/metadata';
import { Compare } from '../../src/next/client';

const meta = metaFor('/compare');
export const metadata = toMetadata(meta);

export default function Page() {
  return (
    <>
      <JsonLd meta={meta} />
      <Compare />
    </>
  );
}
