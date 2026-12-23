import type { MetadataRoute } from 'next';
import { getEventos, getJogos } from '@/lib/content';
import { siteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/', '/artigos/', '/faq/', '/noticias/', '/repositorio/',
    '/repositorio/colecoes/', '/repositorio/jogos/',
    ...getEventos().map(({ slug }) => `/repositorio/colecoes/${slug}/`),
    ...getJogos().map(({ slug }) => `/repositorio/jogos/${slug}/`)
  ].map((path) => ({ url: new URL(path, siteUrl).href }));
}
