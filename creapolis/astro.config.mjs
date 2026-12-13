import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://creapolis.dev',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: true,
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'pt'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false, // / lo resuelve public/index.html (detección de idioma)
    },
  },
  redirects: {
    '/servicios': '/es/servicios',
    '/services': '/en/services',
    '/contacto': '/es/contacto',
    '/contact': '/en/contact',
    '/sobre': '/es/sobre',
    '/about': '/en/about',
    '/proyectos': '/es/proyectos',
    '/projects': '/en/projects',
    '/blog': '/es/blog',
    '/solennix': '/es/proyectos/solennix',
    '/solennix/guide': '/es/proyectos/solennix/guide',
    '/solennix/tips': '/es/proyectos/solennix/tips',
    '/solennix/feedback': '/es/proyectos/solennix/feedback',
    '/pepinillo': '/es/proyectos/pepinillo',
    '/pepinillo/guide': '/en/projects/pepinillo/guide',
    '/pepinillo/tips': '/en/projects/pepinillo/tips',
    '/pepinillo/feedback': '/en/projects/pepinillo/feedback',
    '/proyectos/pepinillo': '/es/proyectos/pepinillo',
    '/proyectos/pepinillo/guide': '/es/proyectos/pepinillo/guide',
    '/proyectos/pepinillo/tips': '/es/proyectos/pepinillo/tips',
    '/proyectos/pepinillo/feedback': '/es/proyectos/pepinillo/feedback',
    '/proyectos/peliculas': '/es/proyectos/peliculas',
    '/proyectos/solennix': '/es/proyectos/solennix',
    '/proyectos/solennix/guide': '/es/proyectos/solennix/guide',
    '/proyectos/solennix/tips': '/es/proyectos/solennix/tips',
    '/proyectos/solennix/feedback': '/es/proyectos/solennix/feedback',
    '/proyectos/subscription-guardian': '/es/proyectos/subscription-guardian',
    '/proyectos/subscription-guardian/guide': '/es/proyectos/subscription-guardian/guide',
    '/proyectos/subscription-guardian/tips': '/es/proyectos/subscription-guardian/tips',
    '/proyectos/subscription-guardian/feedback': '/es/proyectos/subscription-guardian/feedback',
    // EN/PT translated product routes → canonical /proyectos/ routes
    '/en/projects/solennix': '/en/proyectos/solennix',
    '/en/projects/solennix/guide': '/es/proyectos/solennix/guide', // solo existe en español
    '/en/projects/solennix/tips': '/es/proyectos/solennix/tips', // solo existe en español
    '/en/projects/solennix/feedback': '/es/proyectos/solennix/feedback', // solo existe en español
    '/pt/projetos/solennix': '/pt/proyectos/solennix',
    '/pt/projetos/solennix/guide': '/es/proyectos/solennix/guide', // solo existe en español
    '/pt/projetos/solennix/tips': '/es/proyectos/solennix/tips', // solo existe en español
    '/pt/projetos/solennix/feedback': '/es/proyectos/solennix/feedback', // solo existe en español
  },
  integrations: [
    sitemap({
      i18n: {
        locales: { es: 'es-MX', en: 'en-US', pt: 'pt-BR' },
        defaultLocale: 'es',
      },
      filter: (page) => !page.includes('/404') && !page.includes('/privacidad') && !page.includes('/terminos') && !page.includes('/eliminar-cuenta') && !page.includes('/privacy-policy') && !page.includes('/delete-account') && !page.includes('/terms-of-use'),
      changefreq: 'weekly',
      priority: 0.7,
    }),
  ],
});
