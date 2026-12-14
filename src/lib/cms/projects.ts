import type { Project } from './types';

/** True when featured is boolean true or the legacy string "true". */
export function isFeatured(project: Pick<Project, 'featured'> & { featured?: boolean | string }): boolean {
  const value = project.featured as boolean | string | undefined;
  return value === true || value === 'true';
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
}
