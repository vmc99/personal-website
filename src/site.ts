// Author, navigation and social links: one source for both halves of the site.

export const site = {
  url: 'https://mvamsi.com',
  author: 'Vamsi Mukkamala',
  email: 'hello@mvamsi.com',
  // Where the contact band's "Email" link goes (16 November 2026).
  contactEmail: 'vmuk99@gmail.com',
  blog: {
    name: 'Terminal Logs',
    description: 'I’m Vamsi, and this is my working log: software engineering, AI agents and automation, the things I build and what I learn along the way, and sometimes off the terminal.',
  },
};

// Each topic keeps one field colour across both halves of the site (DESIGN.md: colour carries meaning).
// A post's `topics` use these slugs; an unknown slug falls back to green and its own slug as label.
export type Field = 'green' | 'blue' | 'amber' | 'plum';
export const topics: Record<string, { label: string; field: Field }> = {
  'ai-engineering': { label: 'AI engineering', field: 'amber' },
  automation: { label: 'Automation', field: 'green' },
  hackathons: { label: 'Hackathons', field: 'blue' },
  tools: { label: 'Tools', field: 'plum' },
  notes: { label: 'Notes', field: 'green' },
};
export const topic = (slug: string) => topics[slug] ?? { label: slug, field: 'green' as Field };

// Cloudflare Web Analytics. Empty means off. Get the token from the Cloudflare dashboard:
// Web Analytics > Add a site > mvamsi.com (no DNS change needed), then copy the token from the snippet.
export const analytics = {
  cloudflareToken: '',
};

export const social = [
  { label: 'GitHub', href: 'https://github.com/vmc99' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vmc99' },
  { label: 'X (Twitter)', href: 'https://x.com/vamsi_mukkamala' },
];
export const xHandle = '@vamsi_mukkamala';

// In page order. On small screens these collapse into the menu; the theme button stays out.
export const portfolioNav = [
  { label: 'About', href: '/#about' },
  { label: 'Work', href: '/#work' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Résumé', href: '/static/resume.pdf' },
];

export const blogNav = [
  { label: 'Portfolio', href: '/' },
  { label: 'Tags', href: '/blog/tags/' },
];
