import type { ReactNode } from 'react';
import { PageFrame } from '../src/next/client';

/** Remounts on every navigation, so each page gets its entrance and scroll-reveal animations. */
export default function Template({ children }: { children: ReactNode }) {
  return <PageFrame>{children}</PageFrame>;
}
