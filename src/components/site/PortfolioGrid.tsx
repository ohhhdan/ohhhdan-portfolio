import type { Project } from '@/lib/cms/types';
import { scormPackageExists } from '@/lib/scorm/package-root';
import { PortfolioCard } from './PortfolioCard';

export function PortfolioGrid({
  projects,
  columns = 2,
}: {
  projects: Project[];
  columns?: 1 | 2;
}) {
  const gridClass = columns === 1 ? 'grid-cols-1' : 'sm:grid-cols-2';

  return (
    <ul className={`mx-auto grid max-w-5xl gap-6 ${gridClass}`}>
      {projects.map((p) => {
        const hasLocalScorm = Boolean(p.scormPackageId && scormPackageExists(p.scormPackageId));
        const wide = Boolean(p.wide) && columns === 2;
        return (
          <li key={p.id} className={`h-full ${wide ? 'sm:col-span-2' : ''}`}>
            <PortfolioCard project={p} hasLocalScorm={hasLocalScorm} />
          </li>
        );
      })}
    </ul>
  );
}
