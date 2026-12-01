import { notFoundMeta } from '../src/routing/meta';
import { toMetadata } from '../src/next/metadata';
import { NotFound } from '../src/next/client';

export const metadata = toMetadata(notFoundMeta);

export default function NotFoundRoute() {
  return <NotFound />;
}
