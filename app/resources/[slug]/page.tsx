import { articles } from '../../../src/data/articles';
import { metaFor } from '../../../src/routing/meta';
import { JsonLd, toMetadata } from '../../../src/next/metadata';
import { Article } from '../../../src/next/client';

type Props = { params: Promise<{ slug: string }> };

/** Only the pages listed here exist; anything else is a 404. */
export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return toMetadata(metaFor(`/resources/${slug}`));
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const meta = metaFor(`/resources/${slug}`);
  return (
    <>
      <JsonLd meta={meta} />
      <Article slug={slug} />
    </>
  );
}
