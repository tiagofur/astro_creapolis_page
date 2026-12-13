/**
 * product-pages.ts — Which hub sub-pages each product has, and their SEO
 * metadata in every locale.
 *
 * Guide, tips and feedback take their title and description from the
 * product's own support copy (*-support.ts), so the meta tags always match
 * what the page says. Changelog and privacy use the templates below.
 */

import type { Lang } from '../ui';
import { getProduct } from './products';

export type ProductPage =
  'guide' | 'tips' | 'feedback' | 'changelog' | 'privacy';

/** Sub-pages published for each product, identical in every locale. */
export const productPages: Record<string, ProductPage[]> = {
  solennix: ['guide', 'tips', 'feedback', 'changelog', 'privacy'],
  pepinillo: ['guide', 'tips', 'feedback', 'changelog', 'privacy'],
  'subscription-guardian': [
    'guide',
    'tips',
    'feedback',
    'changelog',
    'privacy',
  ],
  peliculas: ['changelog', 'privacy'],
};

/** All (slug, page) pairs, for getStaticPaths. */
export function getProductPagePaths(): { slug: string; page: ProductPage }[] {
  return Object.entries(productPages).flatMap(([slug, pages]) =>
    pages.map((page) => ({ slug, page })),
  );
}

interface SupportSection {
  eyebrow: string;
  subtitle: string;
}

interface SupportCopy {
  guide: SupportSection;
  tips: SupportSection;
  feedback: SupportSection;
}

const templates: Record<
  Lang,
  Record<'changelog' | 'privacy', { title: string; description: string }>
> = {
  es: {
    changelog: {
      title: 'Changelog — {name}',
      description:
        'Historial de versiones de {name}: novedades, mejoras y correcciones en cada lanzamiento.',
    },
    privacy: {
      title: 'Política de privacidad — {name}',
      description:
        'Qué datos maneja {name}, dónde se guardan, quién accede a ellos y cómo eliminarlos.',
    },
  },
  en: {
    changelog: {
      title: 'Changelog — {name}',
      description:
        'Release history for {name}: new features, improvements and fixes in every version.',
    },
    privacy: {
      title: 'Privacy policy — {name}',
      description:
        'What data {name} handles, where it is stored, who can access it and how to delete it.',
    },
  },
  pt: {
    changelog: {
      title: 'Changelog — {name}',
      description:
        'Histórico de versões do {name}: novidades, melhorias e correções em cada lançamento.',
    },
    privacy: {
      title: 'Política de privacidade — {name}',
      description:
        'Quais dados o {name} manipula, onde ficam armazenados, quem tem acesso e como excluí-los.',
    },
  },
};

/** Drops a trailing lead-in sentence such as "Así se arranca:". */
function toMetaDescription(subtitle: string): string {
  const text = subtitle.trim();
  if (!text.endsWith(':')) return text;
  const lastStop = text.slice(0, -1).lastIndexOf('. ');
  return lastStop === -1 ? text.slice(0, -1) : text.slice(0, lastStop + 1);
}

export function getProductPageMeta(
  slug: string,
  page: ProductPage,
  lang: Lang,
  support?: SupportCopy,
): { title: string; description: string } {
  const name = getProduct(slug)?.name ?? slug;

  if (page === 'changelog' || page === 'privacy') {
    const tpl = templates[lang][page];
    return {
      title: tpl.title.replace('{name}', name),
      description: tpl.description.replace('{name}', name),
    };
  }

  if (!support) {
    throw new Error(`Missing support copy for ${slug}/${page} (${lang})`);
  }
  const section = support[page];
  return {
    title: `${section.eyebrow} — ${name}`,
    description: toMetaDescription(section.subtitle),
  };
}
