import { solutions } from '../../../src/data/solutions';
import { metaFor } from '../../../src/routing/meta';
import { JsonLd, toMetadata } from '../../../src/next/metadata';
import { Solution } from '../../../src/next/client';

type Props = { params: Promise<{ slug: string }> };

/** Only the pages listed here exist; anything else is a 404. */
export const dynamicParams = false;
export function generateStaticParams() {
  return solutions.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return toMetadata(metaFor(`/solutions/${slug}`));
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const meta = metaFor(`/solutions/${slug}`);
  return (
    <>
      <JsonLd meta={meta} />
      <Solution slug={slug} />
    </>
  );
}
