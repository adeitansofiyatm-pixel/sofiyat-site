'use client';
import { useState } from 'react';
import { caseGroups, cases } from '@/lib/content';
import { CaseCard } from './sections';

export default function CaseFilter() {
  const [group, setGroup] = useState<string>('All');
  const list = group === 'All' ? cases : cases.filter((c) => c.group === group);
  const count = (g: string) => (g === 'All' ? cases.length : cases.filter((c) => c.group === g).length);
  return (
    <>
      <div className="case-filter" role="group" aria-label="Filter case studies">
        {['All', ...caseGroups].map((g) => (
          <button key={g} type="button" className={g === group ? 'active' : ''} aria-pressed={g === group} onClick={() => setGroup(g)}>
            {g}<span>{count(g)}</span>
          </button>
        ))}
      </div>
      <div className="cases cases-page">{list.map((c) => <CaseCard key={c.id} c={c} />)}</div>
    </>
  );
}
