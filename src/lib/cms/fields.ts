export type FieldDef =
  | { type: 'text'; key: string; label: string; required?: boolean; placeholder?: string }
  | { type: 'textarea'; key: string; label: string; placeholder?: string }
  | { type: 'string-array'; key: string; label: string; placeholder?: string }
  | { type: 'bullet-list'; key: string; label: string; placeholder?: string; hint?: string }
  | { type: 'boolean'; key: string; label: string; hint?: string };

export const COLLECTION_FIELDS: Record<string, FieldDef[]> = {
  experience: [
    { type: 'text', key: 'title', label: 'Title', required: true },
    { type: 'text', key: 'company', label: 'Company' },
    { type: 'text', key: 'period', label: 'Period', required: true, placeholder: '2023 to present' },
    {
      type: 'text',
      key: 'roleProgression',
      label: 'Role progression (optional, only if you are not using nested Roles below)',
      placeholder: 'Staff LXD (2025 to 2026) · Senior Curriculum Developer (2023 to 2025)',
    },
    {
      type: 'textarea',
      key: 'description',
      label: 'Description',
    },
    {
      type: 'bullet-list',
      key: 'highlights',
      label: 'Highlights',
      placeholder: 'Write a highlight',
      hint: 'Edit a bullet in place. Use the arrows to change the order.',
    },
    { type: 'text', key: 'presentationLabel', label: 'Media link label', placeholder: 'Watch presentation' },
    { type: 'text', key: 'presentationUrl', label: 'Media URL', placeholder: 'https://…' },
  ],
  projects: [
    { type: 'text', key: 'title', label: 'Title', required: true },
    { type: 'text', key: 'slug', label: 'Slug', required: true, placeholder: 'my-project' },
    { type: 'text', key: 'client', label: 'Client / org' },
    {
      type: 'text',
      key: 'period',
      label: 'Period (optional)',
      placeholder: '2023 to present',
    },
    {
      type: 'boolean',
      key: 'featured',
      label: 'Featured on homepage and Work',
    },
    {
      type: 'boolean',
      key: 'wide',
      label: 'Full-width card on the Portfolio page',
      hint: 'Use this to give one project more room in the grid.',
    },
    {
      type: 'text',
      key: 'engagementLabel',
      label: 'Engagement label',
      placeholder: 'Freelance',
    },
    {
      type: 'text',
      key: 'portfolioGroup',
      label: 'Portfolio group',
      placeholder: 'platform or sample',
    },
    { type: 'textarea', key: 'summary', label: 'Summary (card + case study lead)' },
    { type: 'textarea', key: 'goal', label: 'Goal (shown in The brief)' },
    { type: 'text', key: 'impact', label: 'Headline impact', placeholder: '2.2 → 8+ courses per learner' },
    { type: 'textarea', key: 'briefQuote', label: 'The brief (stakeholder quote)' },
    { type: 'text', key: 'briefAttribution', label: 'Brief attribution', placeholder: 'Director, Customer Acceleration' },
    { type: 'text', key: 'walkthroughVideo', label: 'Walkthrough video path', placeholder: '/video/work/project-walkthrough.mp4' },
    { type: 'text', key: 'walkthroughCaptions', label: 'Walkthrough captions (.vtt path)', placeholder: '/video/work/project-walkthrough.vtt' },
    { type: 'textarea', key: 'roleLine', label: 'Role (optional)' },
    { type: 'textarea', key: 'context', label: 'Context (2 sentences)' },
    { type: 'textarea', key: 'problem', label: 'Problem', placeholder: 'What needed to change?' },
    { type: 'string-array', key: 'approach', label: 'Approach (bullets)' },
    { type: 'string-array', key: 'results', label: 'Results' },
    { type: 'textarea', key: 'sampleNote', label: 'Sample note when no public link', placeholder: 'Samples available on request.' },
    {
      type: 'string-array',
      key: 'screenshots',
      label: 'Screenshot URLs (one per line)',
      placeholder: '/images/work/project-1.webp',
    },
    { type: 'string-array', key: 'technologies', label: 'Tools (one per line)' },
    {
      type: 'text',
      key: 'scormPackageId',
      label: 'On-site sample id (optional)',
      placeholder: 'only if you host a package on this site',
    },
  ],
  education: [
    { type: 'text', key: 'degree', label: 'Degree', required: true },
    { type: 'text', key: 'institution', label: 'Institution', required: true },
    { type: 'text', key: 'year', label: 'Year' },
    { type: 'textarea', key: 'details', label: 'Details' },
  ],
  credentials: [
    { type: 'text', key: 'name', label: 'Name', required: true },
    { type: 'text', key: 'issuer', label: 'Issuer', required: true },
    { type: 'text', key: 'year', label: 'Year' },
  ],
  awards: [
    { type: 'text', key: 'name', label: 'Award name', required: true },
    { type: 'text', key: 'org', label: 'Organization', required: true },
    { type: 'text', key: 'year', label: 'Year' },
    { type: 'textarea', key: 'description', label: 'Description' },
  ],
  presentations: [
    { type: 'text', key: 'name', label: 'Title', required: true },
    { type: 'text', key: 'event', label: 'Event', required: true },
    { type: 'text', key: 'year', label: 'Year' },
    { type: 'textarea', key: 'description', label: 'Description' },
    { type: 'text', key: 'url', label: 'URL' },
  ],
  skills: [
    { type: 'text', key: 'name', label: 'Category name', required: true },
    { type: 'string-array', key: 'skills', label: 'Skills' },
  ],
};

export const COLLECTION_LABELS: Record<string, string> = {
  experience: 'Experience',
  projects: 'Portfolio',
  education: 'Education',
  credentials: 'Credentials',
  awards: 'Awards',
  presentations: 'Presentations',
  skills: 'Skills',
};

export const COLLECTIONS = Object.keys(COLLECTION_LABELS);

const LABEL_KEYS: Record<string, string> = {
  projects: 'title',
  experience: 'title',
  education: 'degree',
  credentials: 'name',
  awards: 'name',
  presentations: 'name',
  skills: 'name',
};

export function getItemLabel(collection: string, item: Record<string, unknown>): string {
  const key = LABEL_KEYS[collection];
  if (key && item[key] != null && String(item[key]).trim()) {
    return String(item[key]);
  }
  const fields = COLLECTION_FIELDS[collection] ?? [];
  const first = fields.find((f) => f.type === 'text');
  if (!first) return String(item.id ?? 'Item');
  return String(item[first.key] ?? 'Untitled');
}
