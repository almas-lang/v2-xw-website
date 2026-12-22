import type { Metadata } from 'next';
import Link from 'next/link';
import RecruitmentAudienceMapGate from '@/components/blog/RecruitmentAudienceMapGate';

export const metadata: Metadata = {
  title: 'UX Recruitment Audience Map | Xperience Wave',
  description:
    'Free reference for UX designers on the job hunt. Every audience in the design hiring funnel broken down: the ATS gate, recruiter, hiring manager, design team, founder, PM, and engineering lead. What each one scans for, their pet peeves, and how to speak their language.',
  keywords: [
    'UX recruitment audience map',
    'UX hiring funnel',
    'UX interview preparation',
    'UX job search strategy',
    'ATS resume UX designer',
    'UX recruiter resume scan',
    'design interview rounds',
    'UX job search India',
  ],
  alternates: {
    canonical: 'https://xperiencewave.com/resources/tools/ux-recruitment-audience-map',
  },
};

const whatsInside = [
  'The ATS gate: what the software scans for and how to pass it',
  'The recruiter, the hiring manager, and the design team: what each one scans for, what motivates them, their pet peeves, and how to deal with them',
  'The cross-functional round split into its three real audiences: the founder, the product manager, and the engineering lead',
  'A quick reference table: the question each audience is asking and what to answer with',
];

export default function RecruitmentAudienceMapPage() {
  return (
    <main className="pt-24 md:pt-32 pb-16 md:pb-24">
      <div className="px-5 md:px-8 max-w-[800px] mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-6 md:mb-8 text-sm text-g400">
          <Link href="/resources" className="hover:text-accent transition-colors">Resources</Link>
          <span className="mx-2">/</span>
          <Link href="/resources/tools" className="hover:text-accent transition-colors">Tools</Link>
          <span className="mx-2">/</span>
          <span className="text-g600">UX Recruitment Audience Map</span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-6 md:w-8 h-[2px] bg-accent" />
          <span className="font-body text-[10px] md:text-xs uppercase tracking-[0.2em] text-accent font-medium">Free Download</span>
        </div>
        <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-carbon mb-4 md:mb-6">
          UX Recruitment Audience Map
        </h1>
        <p className="font-body text-base md:text-lg text-g600 leading-relaxed mb-4">
          The recruitment process puts you through a gate and then in front of multiple audiences. Each one evaluates you differently, speaks a different language, and can end your candidacy for a completely different reason.
        </p>
        <p className="font-body text-base md:text-lg text-g600 leading-relaxed mb-8">
          This map breaks down every person in the design hiring funnel so you know who you&apos;re talking to before they meet you. Keep it open before every application and every interview round.
        </p>

        {/* What's inside */}
        <h2 className="font-heading text-xl md:text-2xl font-bold text-carbon mb-4">
          What&apos;s inside
        </h2>
        <ul className="space-y-3 mb-8">
          {whatsInside.map((item) => (
            <li key={item} className="flex items-start gap-3 font-body text-base md:text-lg text-g600 leading-relaxed">
              <svg className="w-5 h-5 text-accent shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Email gate */}
        <RecruitmentAudienceMapGate />

        {/* Context link */}
        <p className="font-body text-base md:text-lg text-g600 leading-relaxed mt-8">
          Want the full approach behind this map? Read{' '}
          <Link href="/resources/blogs/why-ux-designers-cant-get-interviews" className="text-accent hover:underline font-medium">
            Why UX Designers Can&apos;t Get Interviews (And What Actually Works Instead)
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
