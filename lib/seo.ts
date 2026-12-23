import type { Metadata } from 'next';

export const siteUrl = 'https://laje.cin.ufpe.br';
export const siteDescription = 'Liga Acadêmica de Jogos Eletrônicos do CIn/UFPE. Conheça a LAJE e explore seus jogos, eventos e coleções.';

export function pageMetadata(path: string, title: string, description: string, cover?: string): Metadata {
  const image = cover?.trim();
  const images = image && !image.includes('/assets/mock/')
    ? [{ url: image, alt: title }]
    : [{ url: '/social-preview.png', width: 1200, height: 630, alt: 'LAJE — Liga Acadêmica de Jogos Eletrônicos' }];
  const preview = { title: title === 'LAJE' ? title : `${title} | LAJE`, description, images };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...preview, url: path, siteName: 'LAJE', locale: 'pt_BR', type: 'website' },
    twitter: { ...preview, card: 'summary_large_image' }
  };
}
