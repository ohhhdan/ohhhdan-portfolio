import type { Metadata } from 'next';
import { BackgroundIntro } from '@/components/site/BackgroundIntro';
import { ExperienceBlock } from '@/components/site/ExperienceBlock';
import { SkillsBlock } from '@/components/site/SkillsBlock';
import { EducationBlock } from '@/components/site/EducationBlock';
import { AwardsBlock } from '@/components/site/AwardsBlock';
import { getCollection, getSingleton } from '@/lib/cms/db';
import type {
  Profile,
  ExperienceItem,
  SkillCategory,
  EducationItem,
  CredentialItem,
  AwardItem,
  EngagementItem,
  TalkItem,
} from '@/lib/cms/types';

export const metadata: Metadata = {
  title: 'Bio & resume',
  description:
    'Dan Winter is a learning experience design leader with fifteen years in customer education. Experience, skills, education, and awards.',
  alternates: { canonical: '/background' },
  openGraph: {
    title: 'Bio & resume | Dan Winter',
    description:
      'Dan Winter is a learning experience design leader with fifteen years in customer education. Experience, skills, education, and awards.',
    url: '/background',
  },
};

export default function BackgroundPage() {
  const profile = getSingleton<Profile>('profile');
  if (!profile) {
    return (
      <div className="px-4 py-24 text-center">
        <p className="text-ink-muted">This page is still being set up. Please check back soon.</p>
      </div>
    );
  }

  const experience = getCollection<ExperienceItem>('experience');
  const skills = getCollection<SkillCategory>('skills');
  const education = getCollection<EducationItem>('education');
  const credentials = getCollection<CredentialItem>('credentials');
  const awards = getCollection<AwardItem>('awards');
  const talks = getCollection<TalkItem>('presentations');
  const engagements = getCollection<EngagementItem>('engagements');

  return (
    <div className="print-resume bg-paper pb-10 sm:pb-12">
      <BackgroundIntro profile={profile} />
      <ExperienceBlock items={experience} />
      <SkillsBlock categories={skills} />
      <EducationBlock education={education} credentials={credentials} />
      <AwardsBlock awards={awards} talks={talks} engagements={engagements} />
    </div>
  );
}
