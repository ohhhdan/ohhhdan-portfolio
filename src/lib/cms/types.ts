export interface Profile {
  name: string;
  tagline: string;
  headline: string;
  /** Short public summary. Plain first person. */
  summary: string;
  location: string;
  email: string;
  rolesLine: string;
  bioParagraphs: string[];
}

export interface WorkPageSettings {
  intro: string;
  featuredHeading: string;
  earlierHeading: string;
  columns: 1 | 2;
}

export interface ExperienceRole {
  title: string;
  period: string;
  description?: string;
  highlights: string[];
  presentationUrl?: string;
  presentationLabel?: string;
}

export interface EarlierRole {
  title: string;
  company: string;
  period?: string;
}

export interface ExperienceItem {
  id: string;
  sortOrder: number;
  title: string;
  company: string;
  period: string;
  /** Optional promotion path (legacy); prefer `roles` for multi-role employers. */
  roleProgression?: string;
  /** Multiple roles at the same company, newest first. */
  roles?: ExperienceRole[];
  description: string;
  highlights: string[];
  presentationUrl?: string;
  presentationLabel?: string;
  /** Compressed earlier jobs, rendered as a list rather than a case study. */
  lines?: EarlierRole[];
}

export interface SkillCategory {
  id: string;
  sortOrder: number;
  name: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  sortOrder: number;
  degree: string;
  institution: string;
  year?: string;
  details?: string;
}

export interface CredentialItem {
  id: string;
  sortOrder: number;
  name: string;
  issuer: string;
  year?: string;
}

export interface AwardItem {
  id: string;
  sortOrder: number;
  name: string;
  org: string;
  year?: string;
  description?: string;
}

/** Talks / presentations (data/presentations.json). */
export interface TalkItem {
  id: string;
  sortOrder: number;
  name: string;
  event: string;
  year?: string;
  description?: string;
  url?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind?: 'external' | 'video' | 'articulate';
  /** If true and href is https, portfolio shows an in-page player. */
  embedOnSite?: boolean;
}

export type ProjectPortfolioGroup = 'platform' | 'sample';

export interface ProjectDecision {
  title: string;
  body: string;
  /** Supporting artifact; shown in the Preview carousel. */
  image?: string;
  caption?: string;
}

export interface Project {
  id: string;
  sortOrder: number;
  slug: string;
  title: string;
  client: string;
  period?: string;
  featured?: boolean;
  /** When true, the card spans the full Portfolio grid width. */
  wide?: boolean;
  engagementLabel?: string;
  portfolioGroup?: ProjectPortfolioGroup;
  summary: string;
  roleLine?: string;
  context?: string;
  problem?: string;
  approach?: string[];
  results?: string[];
  goal?: string;
  impact?: string;
  briefQuote?: string;
  briefAttribution?: string;
  decisions?: ProjectDecision[];
  walkthroughVideo?: string;
  walkthroughCaptions?: string;
  /** Shown when no public sample is available. */
  sampleNote?: string;
  screenshots?: string[];
  technologies: string[];
  links: ProjectLink[];
  /** Folder name under scorm-packages/ when hosted on this site. */
  scormPackageId: string | null;
}
