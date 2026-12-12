export interface NavLink {
  label: string;
  href: string;
}

export interface ArticleItem {
  title: string;
  excerpt: string;
  date: Date;
  readTime: string;
  tags: string[];
  href: string;
}

export type ContactPlatform = 'github' | 'linkedin' | 'x' | 'discord';

export interface ContactLink {
  label: string;
  href: string;
  platform: ContactPlatform;
}

export const siteAuthor = 'Yannik Peschke';
export const siteTitle = 'Yannik Peschke — Platform Architect';
export const siteDescription =
  'Platform Architect for large-scale digital platforms: global commerce, client-facing and internal systems across tech stacks and infrastructure. Writing on architecture governance, platform engineering, developer experience, agentic engineering and AI sovereignty.';

export const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Articles', href: '/articles' },
];

export const contactLinks: ContactLink[] = [
  { label: 'GitHub', href: 'https://github.com/YanPes', platform: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yannik-peschke-a48012108/', platform: 'linkedin' },
  { label: 'X / Twitter', href: 'https://x.com/_yanpes', platform: 'x' },
  { label: 'Discord', href: 'https://discordapp.com/users/rettichmann', platform: 'discord' },
];

export const heroContent = {
  status: 'Available for consulting',
  greeting: 'Hi, I am',
  name: 'Yannik,',
  jobTitle: 'Platform Architect.',
  role: 'I design platforms that let autonomous teams move fast without architectural chaos.',
  scope: 'Global commerce, client-facing products and internal systems, across tech stacks and infrastructure layers.',
  focus: 'Platform Architecture · Architecture Governance · Platform Engineering · Agentic Engineering · Harness Engineering · AI Sovereignty · Developer Experience',
  ctaLabel: 'Read my articles',
  ctaHref: '/articles',
  contactLinks,
};
