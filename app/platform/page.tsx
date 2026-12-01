import { metaFor } from '../../src/routing/meta';
import { JsonLd, toMetadata } from '../../src/next/metadata';
import { Platform } from '../../src/next/client';

const meta = metaFor('/platform');
export const metadata = toMetadata(meta);

export default function Page() {
  return (
    <>
      <JsonLd meta={meta} />
      <Platform />
    </>
  );
}
