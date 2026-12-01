import { metaFor } from '../../src/routing/meta';
import { JsonLd, toMetadata } from '../../src/next/metadata';
import { Resources } from '../../src/next/client';

const meta = metaFor('/resources');
export const metadata = toMetadata(meta);

export default function Page() {
  return (
    <>
      <JsonLd meta={meta} />
      <Resources />
    </>
  );
}
