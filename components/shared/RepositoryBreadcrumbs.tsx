import Link from 'next/link';
import { siteUrl } from '@/lib/seo';

export default function RepositoryBreadcrumbs({ section, detail }: {
  section: 'jogos' | 'colecoes';
  detail?: { slug: string; nome: string };
}) {
  const sectionPath = `/repositorio/${section}/`;
  const items = [
    { name: 'Repositório', path: '/repositorio/' },
    { name: section === 'jogos' ? 'Jogos' : 'Coleções', path: sectionPath },
    ...(detail ? [{ name: detail.nome, path: `${sectionPath}${detail.slug}/` }] : [])
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, index) => ({
      '@type': 'ListItem', position: index + 1, name, item: new URL(path, siteUrl).href
    }))
  };

  return (
    <nav aria-label="Localização no repositório" className="mx-auto w-full max-w-7xl px-4 text-sm">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <ol className="flex flex-wrap items-center gap-2">
        {items.map(({ name, path }, index) => (
          <li key={path} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">›</span>}
            {index === items.length - 1
              ? <span aria-current="page">{name}</span>
              : <Link href={path} className="underline">{name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
