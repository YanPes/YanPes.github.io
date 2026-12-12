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
export const siteTitle = 'Yannik Peschke — Frontend Platform Architect';
export const siteDescription =
  'Frontend Platform Architect focused on platform strategy, federated architectures, Module Federation, Rspack, AI adoption, and engineering platforms at scale.';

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
  name: 'Yannik.',
  role: 'I build engineering platforms that enable autonomous teams to move fast without architectural chaos.',
  focus: 'Platform Engineering · AI Enablement · Engineering Governance · Developer Experience',
  ctaLabel: 'Read my articles',
  ctaHref: '/articles',
  contactLinks,
};
