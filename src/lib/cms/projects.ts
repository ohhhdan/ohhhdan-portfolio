import type { Project } from './types';

/** True when featured is boolean true or the legacy string "true". */
export function isFeatured(project: { featured?: unknown }): boolean {
  return project.featured === true || project.featured === 'true';
}

export function bySortOrder<T extends { sortOrder?: number }>(a: T, b: T): number {
  return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
}

export function getFeaturedProjects(projects: Project[]): Project[] {
  return projects.filter(isFeatured).sort(bySortOrder);
}

export function getEarlierProjects(projects: Project[]): Project[] {
  return projects.filter((p) => !isFeatured(p)).sort(bySortOrder);
}

/** Normalize project fields written through the CMS API / admin form. */
export function normalizeProjectFields(item: Record<string, unknown>): void {
  if (!Array.isArray(item.links)) {
    item.links = [];
  }

  const sid = item.scormPackageId;
  if (sid === undefined) {
    item.scormPackageId = null;
  } else if (typeof sid === 'string' && sid.trim() === '') {
    item.scormPackageId = null;
  }

  if (typeof item.featured === 'string') {
    item.featured = item.featured === 'true' || item.featured === '1';
  } else if (item.featured != null) {
    item.featured = Boolean(item.featured);
  }

  if (typeof item.wide === 'string') {
    item.wide = item.wide === 'true' || item.wide === '1';
  } else if (item.wide != null) {
    item.wide = Boolean(item.wide);
  }
}

export function applyProjectOrder<T extends { id: string; sortOrder: number; featured?: boolean }>(
  projects: T[],
  featuredIds: string[],
  earlierIds: string[],
): T[] {
  const byId = new Map(projects.map((project) => [project.id, project]));
  const used = new Set<string>();
  const ordered: T[] = [];

  featuredIds.forEach((id, index) => {
    const project = byId.get(id);
    if (!project || used.has(id)) return;
    used.add(id);
    ordered.push({ ...project, featured: true, sortOrder: index });
  });

  earlierIds.forEach((id, index) => {
    const project = byId.get(id);
    if (!project || used.has(id)) return;
    used.add(id);
    ordered.push({ ...project, featured: false, sortOrder: featuredIds.length + index });
  });

  for (const project of projects) {
    if (used.has(project.id)) continue;
    ordered.push({
      ...project,
      sortOrder: ordered.length,
    });
  }

  return ordered;
}
