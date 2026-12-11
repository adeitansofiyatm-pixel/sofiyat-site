import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cases } from '@/lib/content';
import CaseStudyView from '@/components/CaseStudyView';

export const dynamicParams = false;
export function generateStaticParams() {
  return cases.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const c = cases.find((x) => x.id === id);
  return c ? { title: c.title, description: `${c.t}. ${c.problem}` } : {};
}

export default async function WorkCasePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const i = cases.findIndex((x) => x.id === id);
  if (i < 0) notFound();
  const more = [1, 2, 3].map((n) => cases[(i + n) % cases.length]);
  return <CaseStudyView c={cases[i]} more={more} share />;
}
