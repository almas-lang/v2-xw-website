// ============================================
// BLOG DATA
// ============================================

export type BlogCategory = 'career-growth' | 'design-skills' | 'industry' | 'interviews' | 'resources';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  image: string;
  author: {
    name: string;
    avatar?: string;
  };
  // Post goes live automatically once this time passes. A bare date like
  // '2026-10-05' means midnight UTC (5:30 AM IST); for a scheduled launch use a
  // full IST timestamp like '2026-10-05T09:00:00+05:30' (9 AM IST).
  publishedAt: string;
  readTime: string;
  // Manual draft flag: keeps a post hidden regardless of publishedAt.
  upcoming?: boolean;
  // Mentee success story: featured in the written-stories section on /success-stories.
  successStory?: boolean;
}

export interface CategoryInfo {
  id: string;
  label: string;
  color: string;
}

// Category configuration with colors
export const blogCategories: CategoryInfo[] = [
  { id: 'all', label: 'All', color: '#FF0023' },
  { id: 'career-growth', label: 'Career Growth', color: '#FF0023' },
  { id: 'design-skills', label: 'Design Skills', color: '#4A90A4' },
  { id: 'industry', label: 'Industry', color: '#4A90A4' },
  { id: 'interviews', label: 'Interviews', color: '#FF6B6B' },
  { id: 'resources', label: 'Resources', color: '#F59E0B' },
];

// Get category color
export const getCategoryColor = (category: string): string => {
  const cat = blogCategories.find(c => c.id === category);
  return cat?.color || '#FF0023';
};

// Get category label
export const getCategoryLabel = (category: string): string => {
  const cat = blogCategories.find(c => c.id === category);
  return cat?.label || category;
};

// Sample blog posts with Unsplash images
export const blogPosts: BlogPost[] = [
  {
    id: '64',
    slug: 'why-ux-designers-cant-get-interviews',
    title: 'Why UX Designers Can\'t Get Interviews (And What Actually Works Instead)',
    excerpt: 'You applied to 150 jobs last month and got nothing. The data says mass applying makes it worse. Delivering good work and selling it to a recruitment audience are two separate skills. The four audiences and one gate in every design hiring funnel, how to build your positioning, and what to do this week.',
    category: 'career-growth' as const,
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-12-22T09:00:00+05:30',
    readTime: '13 min',
  },
  {
    id: '63',
    slug: 'gopicca-designer-to-product-leader',
    title: 'How Gopicca Went From Strong Designer to Future Product Leader in 4 Months',
    excerpt: 'Gopicca was already a strong designer when she joined us. Four months later she moved into a role at substantially higher compensation - and is en route to product leadership. What actually changed wasn\'t her craft. It was her framing, her leadership identity, and how effectively she fights for design.',
    category: 'interviews' as const,
    image: '/images/gopicca-wide.jpg',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-10-27T09:00:00+05:30',
    readTime: '10 min',
    successStory: true,
  },
  {
    id: '62',
    slug: 'career-conversation-non-design-manager',
    title: 'How to Have a Career Growth Conversation When Your Manager Doesn\'t Understand Design',
    excerpt: 'You brought substance and got asked for surface. Most designers report to someone who doesn\'t come from design, and that gap is where careers stall. Why these conversations break down, the translation problem underneath it, and six moves (with the exact sentences) that make your growth visible to the person who controls your trajectory.',
    category: 'career-growth' as const,
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-10-22T09:00:00+05:30',
    readTime: '12 min',
  },
  {
    id: '61',
    slug: 'design-strategy-buzzword-until-you-build-one',
    title: 'Design Strategy Sounds Like a Buzzword Until You Actually Build One',
    excerpt: 'A 15-year veteran stood up in a workshop and said his clients don\'t want strategy, they want screens on time. He was diagnosing the wrong problem. What a design strategy actually is (and isn\'t), what a finished one covers, how to build it in pieces when nobody asked for it, and why the process matters more than the document.',
    category: 'design-skills' as const,
    image: 'https://images.unsplash.com/photo-1528819622765-d6bcf132f793?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-10-19T09:00:00+05:30',
    readTime: '13 min',
  },
  {
    id: '60',
    slug: 'agentic-ux-designers-guide',
    title: 'The UX of AI Agents Is Nothing Like What You\'ve Been Designing. And That\'s the Problem.',
    excerpt: 'A grammar check and a cron job, sold as an "AI agent" in a webinar with 300 attendees. Real agents plan their own steps, make decisions you didn\'t approve, and change behaviour over time. What agents actually are, why conventional UX falls short, the trust problem nobody is designing for, and what changes in your practice.',
    category: 'design-skills' as const,
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-10-15T09:00:00+05:30',
    readTime: '14 min',
  },
  {
    id: '59',
    slug: 'evaluative-vs-exploratory-designer',
    title: 'She Shipped Three Times While He Was Still Researching. They\'re Both Right. That\'s the Problem.',
    excerpt: 'One designer ships fast and iterates. The other researches deep and builds once. Both get to quality, both care about users, and both are deeply frustrated with each other. Two philosophies of quality, where each fails, how AI is widening the gap, and the assessment that tells you which one you default to.',
    category: 'design-skills' as const,
    image: 'https://images.unsplash.com/photo-1542626991-cbc4e32524cc?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-10-12T09:00:00+05:30',
    readTime: '12 min',
  },
  {
    id: '58',
    slug: 'facilitate-workshop-everyone-knows-more',
    title: 'How to Facilitate a Design Workshop When Everyone in the Room Knows More Than You',
    excerpt: 'The developers built the system. The PM has owned the roadmap for a year. The domain expert spots your bad assumptions before you finish stating them. And you\'re supposed to run the workshop. Why designers spiral into churning screens - and the five moves that let you lead the room as its director, not its expert.',
    category: 'design-skills' as const,
    image: 'https://images.unsplash.com/photo-1558403194-611308249627?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2026-10-08T09:00:00+05:30',
    readTime: '11 min',
  },
  {
    id: '57',
    slug: 'pm-credit-design-work',
    title: 'Why Product Managers Get Credit for Your Design Work (And What You Can Do About It)',
    excerpt: 'The PM gets tagged in the congratulatory Slack. You don\'t. This isn\'t one PM being unfair - it\'s structural: proximity, narrative ownership, and organisational default. Why it happens, where design leadership failed, and five shifts that make your contribution impossible to misattribute.',
    category: 'career-growth' as const,
    image: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-10-05',
    readTime: '16 min',
  },
  {
    id: '56',
    slug: 'ux-job-market-india-sep-2026',
    title: 'The UX Job Market in India (Sep 2026): What\'s Actually Hiring, What\'s Shrinking, and What\'s Winning',
    excerpt: 'Job postings are down 71% from the 2022 peak. Yet 82% of design leaders say demand for designers grew. Both are true - the market didn\'t collapse, it restructured. What\'s shrinking, what\'s winning, India-specific salary data by city and sector, and what to do at every experience level.',
    category: 'industry' as const,
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-10-01',
    readTime: '16 min',
  },
  {
    id: '55',
    slug: 'solved-what-you-were-asked-thats-the-problem',
    title: 'You Solved Exactly What You Were Asked to Solve. That\'s the Problem.',
    excerpt: 'The pattern I see most often isn\'t bad designers doing bad work. It\'s good designers doing good work on the wrong problem. They solved exactly what they were asked to solve - beautiful screens, clean flows, polished deliverables - and nobody questioned whether the thing they built was the right thing to build.',
    category: 'design-skills' as const,
    image: 'https://images.unsplash.com/photo-1516383740770-fbcc5ccbece0?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-08-11',
    readTime: '12 min',
  },
  {
    id: '54',
    slug: 'synthetic-users-future-of-ux-research',
    title: 'Synthetic Users Might Seem Like the Future of UX Research. It\'s More Complicated Than You Think.',
    excerpt: 'The question isn\'t whether synthetic users can replace real participants - they can\'t. The question is whether they can provide 20-40% of the signal at a fraction of the cost and time. The data says yes. And the designers who figure out how to use that signal well will outperform both the dismissers and the over-reliers.',
    category: 'design-skills' as const,
    image: 'https://images.unsplash.com/photo-1655720828018-edd2daec9349?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-08-11',
    readTime: '14 min',
  },
  {
    id: '53',
    slug: 'how-to-evaluate-usability-traditionally-and-using-ai',
    title: 'How to Evaluate Usability - Traditionally and Using AI',
    excerpt: 'If you\'re a UX designer and you\'re not evaluating usability, you\'re skipping the part of the job that proves the rest of it worked. What usability actually means, how to evaluate it rigorously, and where AI is genuinely useful versus where it will confidently mislead you.',
    category: 'design-skills' as const,
    image: 'https://images.unsplash.com/photo-1576153192396-180ecef2a715?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-08-01',
    readTime: '14 min',
  },
  {
    id: '52',
    slug: 'which-industry-best-for-designers',
    title: 'Healthcare, Fintech, SaaS - Designers Keep Asking Which Industry Is Best. Here\'s Why That\'s the Wrong Question.',
    excerpt: 'The industry is one of the least reliable predictors of whether you\'ll actually get to practise design well. The most design-mature team I\'ve seen was at a logistics company nobody\'s heard of. The worst was at a well-funded fintech that claimed to be "design-first" on every job posting.',
    category: 'industry' as const,
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-08-01',
    readTime: '14 min',
  },
  {
    id: '51',
    slug: 'visual-graphic-motion-designer-switch-to-ux',
    title: 'I\'ve Been a Visual / Graphic / Motion Designer for 2+ Years - How Do I Switch to UX Without Starting Like a Fresher?',
    excerpt: 'UI/UX designers in India earn 30-35% more than graphic designers at equivalent experience levels. The numbers are clear. But the transition doesn\'t require starting over - it requires understanding what you\'re already carrying and learning to position it.',
    category: 'career-growth' as const,
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-07-27',
    readTime: '12 min',
  },
  {
    id: '50',
    slug: 'designer-to-product-manager-transition',
    title: 'Can a Designer Turn Into a Product Manager? What Does the Preparation Actually Involve?',
    excerpt: 'Nearly half the designers we speak to are thinking about moving into product management. But before we get to the how, there\'s a question almost nobody asks: why? The answer reveals whether PM is the right move - or whether what you\'re really looking for is a design career that\'s finally operating at the level it should be.',
    category: 'career-growth' as const,
    image: 'https://images.unsplash.com/photo-1552664688-cf412ec27db2?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-07-27',
    readTime: '14 min',
  },
  {
    id: '49',
    slug: 'slicing-psds-to-shipping-code-design-handoffs-evolved',
    title: 'From Slicing PSDs to Shipping Front-End Code: How Design Handoffs Evolved - And What Must Never Change',
    excerpt: 'The wall is gone. The zip file is gone. The hundred-page PDF is gone. But despite what you\'d expect, 92% of designers still say the handoff process needs improvement. The tools got dramatically better. The friction didn\'t. That should tell you something about where the real problem lives.',
    category: 'design-skills' as const,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-07-27',
    readTime: '16 min',
  },
  {
    id: '48',
    slug: 'ux-job-market-changed-strategy-hasnt',
    title: 'The UX Job Market Has Changed. Your Strategy for Getting Noticed Hasn\'t.',
    excerpt: 'The market shifted - and most designers didn\'t shift with it. If you\'re still presenting yourself the way you did in 2019, you\'re competing in a race that finished three years ago. 11 shifts you can\'t afford to ignore.',
    category: 'career-growth' as const,
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-07-24',
    readTime: '14 min',
  },
  {
    id: '47',
    slug: 'design-leadership-in-turmoil',
    title: 'Design Leadership Is in Turmoil. And No One\'s Talking About It.',
    excerpt: 'The market is revealing who was always leading and who was just holding a title. Design managers whose primary contribution was managing people have no structural justification in this environment. The question is whether you\'re going to be one of the leaders who makes it through.',
    category: 'industry' as const,
    image: 'https://images.unsplash.com/photo-1573167243872-43c6433b9d40?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2026-07-24',
    readTime: '12 min',
  },
  {
    id: '46',
    slug: 'ai-will-change-everything-except-what-matters',
    title: 'AI Will Change Everything About Design. Except the Part That Actually Matters.',
    excerpt: 'AI can produce deliverables faster than ever. But the layer of design skill that AI cannot reach - tacit knowledge, stakeholder influence, contextual judgment - is where design quality lives. If you let that layer atrophy, you\'ll discover the loss at the worst possible moment.',
    category: 'industry' as const,
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-07-07',
    readTime: '14 min',
  },
  {
    id: '45',
    slug: '5-things-senior-designers-ai',
    title: '5 Things Senior Designers Should Be Doing With AI - None of Them Involve Figma Plugins',
    excerpt: 'The conversation around AI in design has been reduced to tools. The designers who are actually getting ahead aren\'t the ones who\'ve mastered the most plugins - they\'re the ones who\'ve fundamentally changed how they think about design in an AI-capable world.',
    category: 'industry' as const,
    image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-06-30',
    readTime: '12 min',
  },
  {
    id: '44',
    slug: '7-second-portfolio-test',
    title: 'The 7-Second Portfolio Test: What Happens When a Hiring Manager Opens Your Portfolio',
    excerpt: 'A hiring manager opens your portfolio. They have 40 more to review this week. In seven seconds, three things happen - and by the time those seconds are over, your portfolio has either earned a deeper look or been closed. Here is what actually happens and how to fix it.',
    category: 'career-growth' as const,
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-06-08',
    readTime: '22 min',
  },
  {
    id: '43',
    slug: 'ai-as-design-material',
    title: 'AI as Design Material: How Knowing What AI Can Do Changes What You Design',
    excerpt: 'Every conversation about AI and design is about process - faster research, faster prototyping. This blog is about something more important: how knowing what AI is capable of changes what you put in the product. A taxonomy of ten capabilities that make new experiences designable.',
    category: 'industry' as const,
    image: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-06-08',
    readTime: '25 min',
  },
  {
    id: '42',
    slug: 'ai-replace-designers-wrong-question',
    title: 'Why "AI Will Replace Designers" Is the Wrong Question',
    excerpt: 'The design community has split into two camps - and both are wrong. Neither panic nor complacency serves you. What you need is an accurate mental model of what AI can and cannot do, updated regularly, and applied practically to your career.',
    category: 'industry' as const,
    image: 'https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-05-23',
    readTime: '20 min',
  },
  {
    id: '41',
    slug: 'personal-ai-workflow-designer',
    title: 'How to Build Your Personal AI Workflow as a Designer (Without Losing What Makes You Good)',
    excerpt: 'Your AI usage is still chaotic. You reach for AI when you remember it exists, not because it is integrated into how you work. This blog gives you a filter for deciding where AI belongs in your specific work and where it does not.',
    category: 'design-skills' as const,
    image: 'https://images.unsplash.com/photo-1684369176170-463e84248b70?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-05-18',
    readTime: '18 min',
  },
  {
    id: '40',
    slug: 'what-should-design-team-look-like-2026',
    title: 'What Should a Design Team Look Like in 2026?',
    excerpt: 'AI is collapsing the lanes between design roles. But the answer is not fewer people - it is a fundamentally different structure built around orchestration, strategy, governance, and practice.',
    category: 'industry' as const,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-05-15',
    readTime: '20 min',
  },
  {
    id: '39',
    slug: 'evaluating-ai-tools-design-leaders-framework',
    title: 'A Design Leader\'s Framework for Evaluating AI Tools (Without Losing What Makes Design Work)',
    excerpt: 'The default evaluation criteria most teams use - time saved, output quality, ease of integration - miss the most important question. They measure whether the tool produces the deliverable faster, not whether it preserves the purpose of the activity.',
    category: 'industry' as const,
    image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-05-13',
    readTime: '22 min',
  },
  {
    id: '38',
    slug: 'hiring-senior-designers-immature-design-org',
    title: 'What Happens When You Hire Senior Designers Into an Immature Design Org',
    excerpt: 'A company decides it needs better design and hires a senior designer. The senior designer arrives and discovers there is no design function to elevate. The mismatch damages both sides - and it is systemic.',
    category: 'industry' as const,
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-05-11',
    readTime: '20 min',
  },
  {
    id: '37',
    slug: 'ux-research-never-makes-it-into-roadmap',
    title: 'Why Your UX Research Never Makes It Into the Roadmap',
    excerpt: 'The organisation is not the bottleneck. The way you positioned the research is. Until designers learn to sell research as a business input rather than a design activity, their insights will keep dying in slide decks.',
    category: 'design-skills' as const,
    image: 'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2026-05-07',
    readTime: '18 min',
  },
  {
    id: '36',
    slug: 'stakeholder-management-for-designers',
    title: 'Stakeholder Management for Designers: Why Your Best Work Keeps Getting Ignored (And How to Fix It)',
    excerpt: 'Stakeholder management is not a soft skill you pick up along the way. It is the skill that determines whether your design work shapes decisions or decorates them.',
    category: 'design-skills' as const,
    image: 'https://images.unsplash.com/photo-1560439514-4e9645039924?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-05-06',
    readTime: '16 min',
  },
  {
    id: '35',
    slug: 'hidden-cost-promoting-ic-designer-manager',
    title: 'The Hidden Cost of Promoting Your Best IC Designer to Manager',
    excerpt: 'You did not just get a bad manager. You lost your best designer. That is two losses in one decision. The numbers, the patterns, and what to do instead.',
    category: 'career-growth' as const,
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2026-04-18',
    readTime: '12 min',
  },
  {
    id: '34',
    slug: 'ux-career-ladder-levels-india',
    title: 'Junior to CXO: What Each Level of the UX Career Ladder Actually Demands in India',
    excerpt: 'What does each level of the UX career ladder actually demand in India - not on paper, but in practice? From Associate to CXO, including where Indian designers get stuck at each level.',
    category: 'career-growth' as const,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-03-31',
    readTime: '12 min',
  },
  {
    id: '33',
    slug: 'inside-look-1-1-ux-mentorship',
    title: 'What Happens in Week 1-12 of a 1:1 UX Mentorship (An Inside Look)',
    excerpt: 'Sheetal became Design Lead in 2 months. Shreekanth landed Wipro in 5 weeks. Kritika landed a Lead role at a German company in 3 months. This is not what they learned - it is how they were taught.',
    category: 'career-growth' as const,
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2026-04-24',
    readTime: '14 min',
  },
  {
    id: '32',
    slug: 'salary-negotiation-ux-designers-india',
    title: 'Salary Negotiation for UX Designers: Scripts, Data, and What Actually Works in India',
    excerpt: 'Vaibhav was laid off at \u20B917L. One month later: \u20B921L and \u20B924L offers. Same skills. Different negotiation. Verified salary data, the RIVER framework, and word-for-word scripts for UX designers in India.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-04-21',
    readTime: '16 min',
  },
  {
    id: '1',
    slug: 'ai-first-design-senior-ux',
    title: 'AI-First Design: What Senior UX Designers Need',
    excerpt: 'Learn how to transform your UX portfolio from a visual showcase into a strategic narrative that lands senior roles.',
    category: 'industry',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-01-15',
    readTime: '6 min',
  },
  {
    id: '2',
    slug: 'designer-to-design-leader',
    title: 'Transitioning from Designer to Design Leader',
    excerpt: 'Moving into design leadership requires more than just great design skills. Learn the mindset shifts needed.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2026-01-12',
    readTime: '6 min',
    upcoming: true,
  },
  {
    id: '3',
    slug: 'why-courses-dont-work',
    title: "Why UX Design Courses Don't Get You Senior Roles (And What Actually Works)",
    excerpt: "Done with HFI, Designerrs, NextLeap, IIT/NID programs and still stuck? Here's why UX certificates don't land senior roles, and what 3,000+ designers taught us.",
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2026-01-10',
    readTime: '7 min',
  },
  {
    id: '12',
    slug: 'design-team-plateau-10-people',
    title: 'Why Most Design Teams Plateau After 10 People (And How to Break Through)',
    excerpt: 'You have 10 designers and 200 developers. Nobody planned that ratio. The first 10 were allocated, not hired strategically. Here is why design teams plateau at 10 and how to break through.',
    category: 'industry',
    image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-04-09',
    readTime: '14 min',
  },
  {
    id: '13',
    slug: 'why-courses-dont-get-leadership-roles',
    title: "Why UX Design Courses Don't Get You Senior & Leadership Roles",
    excerpt: "You've mastered design. But courses won't teach you executive presence, stakeholder management, or how to lead teams. Here's what actually works.",
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-01-13',
    readTime: '4 min',
  },
  {
    id: '24',
    slug: '12l-vs-30l-ux-designer-difference',
    title: 'The Difference Between a \u20B912L and \u20B930L UX Designer (It\u2019s Not Skills)',
    excerpt: 'The gap between a \u20B912L and \u20B930L UX designer in India has nothing to do with skills. Here is what the visibility trap actually is, and what makes a designer legible as valuable.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2026-03-19',
    readTime: '8 min',
  },
  {
    id: '27',
    slug: 'conversations-senior-designers-have',
    title: 'The 5 Conversations Senior Designers Have That Mid-Level Designers Don\'t',
    excerpt: 'The gap between mid-level and senior UX designers is not experience or tools. It is five specific conversations, questions senior designers ask before walking into any room. Murad breaks them down.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-03-28',
    readTime: '9 min',
  },
  {
    id: '26',
    slug: 'what-design-managers-look-for-senior-ux-hiring',
    title: 'What Design Managers Actually Look for When Hiring Senior UX Designers',
    excerpt: 'In a job application, you are the product and the recruiter is the user. Almas breaks down what design managers are actually evaluating at every stage of the senior UX hiring process, and the signals that win and lose candidacies.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2026-03-29',
    readTime: '9 min',
  },
  {
    id: '31',
    slug: 'how-to-evaluate-ux-mentorship-program',
    title: 'How to Evaluate a UX Mentorship Program (Before You Waste \u20B950K)',
    excerpt: 'A 100-point framework for evaluating any UX mentorship program before you invest \u20B950K. Six categories, an interactive scoring tool, and the exact questions to ask.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-03-29',
    readTime: '11 min',
  },
  {
    id: '30',
    slug: 'ic-to-manager-trap-designers',
    title: 'The IC-to-Manager Trap: Why Great Designers Fail as Design Leaders',
    excerpt: '60% of new managers fail within 24 months. 82% were never trained. A designer with 11 years of experience quit in three weeks. Not because he couldn\'t lead - because he was never prepared to. Here is how to prepare before you get the title.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-03-29',
    readTime: '14 min',
  },
  {
    id: '29',
    slug: 'career-switch-to-ux-india-timeline',
    title: 'The Honest Career Switcher Timeline: From Zero to UX Job Offer in India',
    excerpt: 'Most career switchers land a UX role in 6-9 months with the right structure. Almas gives the honest timeline - the 3+3+3 framework, the shifting skills concept, and the three traps that cost most people months.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2026-03-29',
    readTime: '10 min',
  },
  {
    id: '28',
    slug: 'design-thinking-vs-design-strategy',
    title: 'Design Thinking Was Never For Designers. Design Strategy Is.',
    excerpt: 'Design Thinking was built to teach non-designers to think like designers. It was never built to be how designers actually design. Almas explains what Design Thinking actually solved, why the workshop format failed, and what Design Strategy does differently.',
    category: 'design-skills',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2026-03-30',
    readTime: '10 min',
  },
  {
    id: '25',
    slug: 'ux-career-ladder-india',
    title: 'The UX Career Ladder Is Broken in India. Here\'s the Path That Actually Works.',
    excerpt: 'The standard UX career ladder was written for the West. Murad breaks down what actually moves designers forward in Indian workplaces, the hierarchy, the politics, and the real career map from 0 to 10+ years.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-03-30',
    readTime: '10 min',
  },
  {
    id: '23',
    slug: 'ux-designer-product-strategy-table',
    title: 'How to Get a Seat at the Product Strategy Table as a UX Designer',
    excerpt: 'Most UX designers are handed strategy as a brief, not a conversation. Here is what the product strategy table actually is, and the eight specific moves that get you in and keep you there.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-03-26',
    readTime: '9 min',
  },
  {
    id: '22',
    slug: 'ghosted-after-round-2-ux-interview',
    title: 'Why UX Designers Get Ghosted After Round 2 Interviews',
    excerpt: 'You cleared Round 1. Then nothing. Here are the two specific reasons UX designers get ghosted after Round 2 - the bad salesman problem and the hollow portfolio - and what to do about both.',
    category: 'interviews',
    image: 'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2026-03-07',
    readTime: '10 min',
  },
  {
    id: '21',
    slug: 'nda-work-ux-portfolio',
    title: 'Your NDA Isn\'t the Problem. Your Portfolio Strategy Is.',
    excerpt: 'Almost every designer with meaningful experience has NDA constraints. Here are five specific approaches to showing the work - with Krishna\'s story as proof of concept.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-03-07',
    readTime: '8 min',
  },
  {
    id: '20',
    slug: 'ai-job-designer-type',
    title: 'AI Isn\'t Taking Your Job. But This Type of Designer Will.',
    excerpt: 'AI isn\'t the threat. A specific type of designer is. Here are the three archetypes emerging in the AI era - and which one hiring managers are choosing.',
    category: 'industry',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-03-07',
    readTime: '9 min',
  },
  {
    id: '19',
    slug: 'senior-ux-designer-delivery-person',
    title: 'You\'re a Senior Designer in Title. You\'re Still Being Treated Like a Delivery Person.',
    excerpt: 'You have the title. You still feel like a delivery person. Here\'s why - and the PIE Model: a three-stage approach to moving from execution to influence.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2026-03-07',
    readTime: '7 min',
  },
  {
    id: '18',
    slug: 'why-no-ux-interview-calls',
    title: 'Why You\'re Not Getting UX Interview Calls (It\'s Not Your Portfolio)',
    excerpt: 'Sending 100 job applications and hearing nothing back? The real problem isn\'t your portfolio - it\'s how you\'re thinking about the entire process. Here\'s what we\'ve learned from 3,000+ designers.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-03-03',
    readTime: '7 min',
  },
  {
    id: '17',
    slug: 'mixed-methods-ux-research-guide',
    title: 'Mixed-Methods UX Research: When to Use It, How to Do It, and Why It Doubled Our Revenue',
    excerpt: 'Most designers treat qual and quant as separate tools. Senior designers know how to combine them. Learn the SPEAR framework for mixed-methods research that actually drives business outcomes.',
    category: 'design-skills',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-02-26',
    readTime: '10 min',
  },
  {
    id: '16',
    slug: 'ai-predicts-so-do-you-difference',
    title: 'AI Predicts. So Do You. Here\'s The Difference That Actually Matters.',
    excerpt: 'Both AI and humans are prediction machines. But there\'s one crucial difference - skin in the game. Explore what neuroscience tells us about how we learn vs how machines learn.',
    category: 'industry',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-02-23',
    readTime: '7 min',
  },
  {
    id: '15',
    slug: 'business-driven-ux-portfolio',
    title: 'From Pixel-Pusher to Impact-Maker: Your Guide to a Business-Driven UX Portfolio',
    excerpt: 'Your UX portfolio is full of screens and nobody\'s calling back. Here\'s how to rebuild it around business impact, strategic decisions, and the narrative that actually gets you hired.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-02-16',
    readTime: '8 min',
  },
  {
    id: '14',
    slug: 'grow-as-solo-designer',
    title: 'How To Grow When You\'re The Only Designer On The Team',
    excerpt: 'A real story about surviving, building trust, and eventually leading design in environments that didn\'t care about it.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-02-09',
    readTime: '8 min',
  },
  {
    id: '4',
    slug: 'break-into-senior-ux-roles-2026',
    title: 'How to Break Into Senior UX Roles in 2026',
    excerpt: 'The path to senior roles has changed dramatically. Here\'s what hiring managers actually look for and how to position yourself for success in today\'s competitive market.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-01-08',
    readTime: '8 min',
    upcoming: true,
  },
  {
    id: '5',
    slug: 'portfolio-mistakes-designers-make',
    title: '7 Portfolio Mistakes That Cost You the Job',
    excerpt: 'After reviewing 500+ portfolios, these are the patterns I see that immediately disqualify candidates. Avoid these and stand out.',
    category: 'career-growth',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2026-01-05',
    readTime: '6 min',
    upcoming: true,
  },
  {
    id: '6',
    slug: 'design-systems-that-scale',
    title: 'Building Design Systems That Actually Scale',
    excerpt: 'A practical guide to creating design systems that grow with your product and team without becoming a maintenance nightmare.',
    category: 'design-skills',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2026-01-03',
    readTime: '10 min',
    upcoming: true,
  },
  {
    id: '7',
    slug: 'ux-salary-guide-india-2026',
    title: 'UX Salary Guide: India 2026',
    excerpt: 'Comprehensive breakdown of UX salaries across experience levels, cities, and company types. Know your worth before your next negotiation.',
    category: 'industry',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2025-12-28',
    readTime: '12 min',
    upcoming: true,
  },
  {
    id: '8',
    slug: 'from-graphic-to-ux-designer',
    title: 'From Graphic Designer to UX Lead: My Journey',
    excerpt: 'How I transitioned from print design to leading a UX team at a Fortune 500 company in just 4 years. The skills that transferred and what I had to unlearn.',
    category: 'interviews',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2025-12-22',
    readTime: '7 min',
    upcoming: true,
  },
  {
    id: '9',
    slug: 'figma-plugins-productivity',
    title: '15 Figma Plugins That 10x Your Productivity',
    excerpt: 'Stop doing repetitive tasks manually. These plugins will save you hours every week and make your design workflow seamless.',
    category: 'resources',
    image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=800&q=80',
    author: { name: 'Almas Tasneem' },
    publishedAt: '2025-12-18',
    readTime: '5 min',
    upcoming: true,
  },
  {
    id: '10',
    slug: 'ai-changing-ux-design',
    title: 'How AI is Changing UX Design (And What You Should Learn)',
    excerpt: 'AI won\'t replace designers, but designers who use AI will replace those who don\'t. Here\'s how to stay ahead of the curve.',
    category: 'industry',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2025-12-15',
    readTime: '9 min',
    upcoming: true,
  },
  {
    id: '11',
    slug: 'design-team-systems-problem',
    title: 'Your Design Team Doesn\'t Have a Skills Problem - They Have a Systems Problem',
    excerpt: 'You hired good designers. They went through a rigorous interview process. Then they joined your organisation and stopped being strategic. McKinsey tracked 300 companies and found the difference is never the talent - it is the system.',
    category: 'industry',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80',
    author: { name: 'Shaik Murad' },
    publishedAt: '2026-04-03',
    readTime: '14 min',
  },
];

// A post is live once its publishedAt time has passed, unless the manual
// `upcoming` draft flag is set. In local dev the date check is skipped so
// scheduled posts can be previewed before their publish date.
export const isPostPublished = (post: BlogPost): boolean => {
  if (post.upcoming) return false;
  if (process.env.NODE_ENV === 'development') return true;
  return new Date(post.publishedAt).getTime() <= Date.now();
};

// Get published posts
export const getPublishedPosts = (): BlogPost[] => {
  return blogPosts.filter(isPostPublished);
};

// Get featured post (most recently published)
export const getFeaturedPost = (): BlogPost | undefined => {
  const published = getPublishedPosts();
  return [...published].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())[0];
};

// Get posts by category
export const getPostsByCategory = (category: string): BlogPost[] => {
  const published = getPublishedPosts();
  const filtered = category === 'all' ? published : published.filter(post => post.category === category);
  return [...filtered].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
};

// Get non-featured posts
export const getNonFeaturedPosts = (): BlogPost[] => {
  const featured = getFeaturedPost();
  return getPublishedPosts()
    .filter(post => post.id !== featured?.id)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
};

// Get homepage blogs (featured + 2 more)
export const getHomepageBlogs = (): BlogPost[] => {
  const featured = getFeaturedPost();
  const others = getPublishedPosts()
    .filter(post => post.id !== featured?.id)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 2);
  return featured ? [featured, ...others] : others;
};

// Format date
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  // Pin to IST so every visitor (and the server) sees the intended publish date
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
};

// Search posts by title, excerpt, category label, or author (case-insensitive, all words must match)
export const searchPosts = (posts: BlogPost[], query: string): BlogPost[] => {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return posts;
  return posts.filter(post => {
    const haystack = [
      post.title,
      post.excerpt,
      getCategoryLabel(post.category),
      post.category,
      post.author.name,
    ].join(' ').toLowerCase();
    return terms.every(term => haystack.includes(term));
  });
};
