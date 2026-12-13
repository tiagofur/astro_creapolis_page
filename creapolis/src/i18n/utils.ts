import { defaultLang, type Lang, type UIKey, ui } from './ui';

/**
 * Slug translation map: canonical key → localized slug per language.
 * The canonical key is always the Spanish slug (matches the ES filename).
 * Used by getLocalizedPath() and getAlternateLink() to generate correct URLs.
 */
const slugMap: Record<string, Record<Lang, string>> = {
  contacto: { es: 'contacto', en: 'contact', pt: 'contato' },
  servicios: { es: 'servicios', en: 'services', pt: 'servicos' },
  sobre: { es: 'sobre', en: 'about', pt: 'sobre' },
  proyectos: { es: 'proyectos', en: 'projects', pt: 'projetos' },
};

// Reverse map: localized slug → canonical key, per language (dynamically built)
const reverseSlugMap: Record<string, Record<string, string>> = {};
for (const [canonical, translations] of Object.entries(slugMap)) {
  for (const [lang, slug] of Object.entries(translations)) {
    if (!reverseSlugMap[lang]) reverseSlugMap[lang] = {};
    reverseSlugMap[lang][slug] = canonical;
  }
}

/**
 * Legal pages live at the site root (no /es|/en|/pt prefix) because their
 * URLs are registered in the App Store / Google Play listings. Each document
 * has one URL per language.
 */
export type LegalDoc = 'privacy' | 'terms' | 'deleteAccount';

export const legalPaths: Record<LegalDoc, Record<Lang, string>> = {
  privacy: { es: '/privacidad', en: '/privacy-policy', pt: '/privacidade' },
  terms: { es: '/terminos', en: '/terms-of-use', pt: '/termos-de-uso' },
  deleteAccount: {
    es: '/eliminar-cuenta',
    en: '/delete-account',
    pt: '/excluir-conta',
  },
};

export function getLegalPath(doc: LegalDoc, lang: Lang): string {
  return legalPaths[doc][lang];
}

/** Finds the legal document (and its language) served at `pathname`. */
function matchLegalPath(
  pathname: string,
): { doc: LegalDoc; lang: Lang } | undefined {
  const clean = pathname.replace(/\/+$/, '') || '/';
  for (const [doc, byLang] of Object.entries(legalPaths)) {
    for (const [lang, path] of Object.entries(byLang)) {
      if (path === clean) return { doc: doc as LegalDoc, lang: lang as Lang };
    }
  }
  return undefined;
}

export function getLangFromUrl(url: URL): Lang {
  const legal = matchLegalPath(url.pathname);
  if (legal) return legal.lang;
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  // Use Record<string, string> to allow PT to have fewer keys than ES;
  // missing keys fall back to the default locale via the || operator.
  const locale = ui[lang] as Record<string, any>;
  const fallback = ui[defaultLang] as Record<string, any>;
  return function t(key: UIKey): string {
    return locale[key] || fallback[key];
  };
}

/**
 * Translates a path segment to the given language.
 * e.g. translateSlug('contacto', 'en') → 'contact'
 */
export function translateSlug(slug: string, lang: Lang): string {
  return slugMap[slug]?.[lang] ?? slug;
}

/**
 * Gets the canonical (Spanish) slug from a localized slug.
 * e.g. canonicalSlug('contact', 'en') → 'contacto'
 */
export function canonicalSlug(slug: string, lang: Lang): string {
  return reverseSlugMap[lang]?.[slug] ?? slug;
}

/**
 * Builds a localized path: translates slugs and prefixes with language.
 * e.g. getLocalizedPath('en', '/contacto') → '/en/contact'
 * e.g. getLocalizedPath('es', '/proyectos/pepinillo') → '/es/proyectos/pepinillo'
 * Hash-aware: getLocalizedPath('en', '/servicios#ai-agents') → '/en/services#ai-agents'
 */
export function getLocalizedPath(lang: Lang, path: string): string {
  const hashIdx = path.indexOf('#');
  if (hashIdx === -1) {
    const segments = path.split('/').filter(Boolean);
    const translated = segments.map((s) => translateSlug(s, lang));
    return `/${lang}${translated.length ? `/${translated.join('/')}` : ''}`;
  }
  const base = path.slice(0, hashIdx);
  const hash = path.slice(hashIdx);
  const segments = base.split('/').filter(Boolean);
  const translated = segments.map((s) => translateSlug(s, lang));
  return `/${lang}${translated.length ? `/${translated.join('/')}` : ''}/${hash}`;
}

/**
 * Builds the alternate language link for hreflang.
 * Translates slugs between languages.
 */
export function getAlternateLink(url: URL): { lang: Lang; href: string }[] {
  const legal = matchLegalPath(url.pathname);
  if (legal) {
    return (Object.keys(ui) as Lang[]).map((lang) => ({
      lang,
      href: legalPaths[legal.doc][lang],
    }));
  }
  const currentLang = getLangFromUrl(url);
  const segments = url.pathname.split('/').filter(Boolean).slice(1); // remove lang prefix

  // Convert current slugs to canonical
  const canonicalSegments = segments.map((s) => canonicalSlug(s, currentLang));

  // Generate links for all languages
  return (Object.keys(ui) as Lang[]).map((lang) => {
    if (lang === currentLang) return { lang, href: url.pathname };
    const translated = canonicalSegments.map((s) => translateSlug(s, lang));
    const path = translated.length ? `/${translated.join('/')}` : '';
    return { lang, href: `/${lang}${path}` };
  });
}

export function formatDate(date: Date, lang: Lang): string {
  const locale = lang === 'en' ? 'en-US' : lang === 'pt' ? 'pt-BR' : 'es-MX';
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}
