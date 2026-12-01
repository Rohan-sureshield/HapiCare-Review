import { metaFor } from '../../../src/routing/meta';
import { JsonLd, toMetadata } from '../../../src/next/metadata';
import { Faqs } from '../../../src/next/client';

const meta = metaFor('/resources/faqs');
export const metadata = toMetadata(meta);

export default function Page() {
  return (
    <>
      <JsonLd meta={meta} />
      <Faqs />
    </>
  );
}
