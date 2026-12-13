export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/services', label: 'Services', pageFile: 'ServicesPage' },
  { path: '/our-work', label: 'Our Work', pageFile: 'OurWorkPage' },
  { path: '/about', label: 'About', pageFile: 'AboutPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
  { path: '/privacy', label: 'Privacy Policy', pageFile: 'PrivacyPage' },
  { path: '/terms', label: 'Terms', pageFile: 'TermsPage' },
];
