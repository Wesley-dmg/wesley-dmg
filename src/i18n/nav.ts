import type { TranslationKey } from './utils';

export interface PageLink {
  /** Clé de traduction du libellé. */
  label: TranslationKey;
  /** Chemin sous /{lang}/ ('' = accueil). */
  path: string;
  /** Où afficher le lien. */
  area: 'main' | 'footer';
  /** false tant que la page n'existe pas : le lien n'est pas rendu (pas de lien mort). */
  ready: boolean;
}

// Pages par langue décidées par Wesley : accueil, à propos, projets, services, blog,
// skills, contact, mentions légales, confidentialité. Passer `ready` à true quand
// la page est créée (session 2).
export const pageLinks: PageLink[] = [
  { label: 'nav.home', path: '', area: 'main', ready: true },
  { label: 'nav.about', path: 'about/', area: 'main', ready: false },
  { label: 'nav.projects', path: 'projects/', area: 'main', ready: false },
  { label: 'nav.services', path: 'services/', area: 'main', ready: false },
  { label: 'nav.blog', path: 'blog/', area: 'main', ready: false },
  { label: 'nav.skills', path: 'skills/', area: 'main', ready: false },
  { label: 'nav.contact', path: 'contact/', area: 'main', ready: false },
  { label: 'nav.legal', path: 'legal/', area: 'footer', ready: false },
  { label: 'nav.privacy', path: 'privacy/', area: 'footer', ready: false },
];

export const isReady = (path: string): boolean =>
  pageLinks.some((link) => link.path === path && link.ready);
