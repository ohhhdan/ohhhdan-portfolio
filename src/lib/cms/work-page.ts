import type { WorkPageSettings } from './types';

export const DEFAULT_WORK_PAGE: WorkPageSettings = {
  intro: 'Courses, simulations, and design systems for customer education. Most include a sample you can try.',
  featuredHeading: 'Featured',
  earlierHeading: 'Earlier and independent work',
  columns: 2,
};

export function normalizeWorkPageSettings(input: Partial<WorkPageSettings> | null | undefined): WorkPageSettings {
  const columns = input?.columns === 1 ? 1 : 2;
  return {
    intro: String(input?.intro ?? DEFAULT_WORK_PAGE.intro).trim() || DEFAULT_WORK_PAGE.intro,
    featuredHeading:
      String(input?.featuredHeading ?? DEFAULT_WORK_PAGE.featuredHeading).trim() || DEFAULT_WORK_PAGE.featuredHeading,
    earlierHeading:
      String(input?.earlierHeading ?? DEFAULT_WORK_PAGE.earlierHeading).trim() || DEFAULT_WORK_PAGE.earlierHeading,
    columns,
  };
}
