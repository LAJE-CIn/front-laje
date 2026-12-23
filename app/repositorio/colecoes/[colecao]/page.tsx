// Importações

import { notFound } from 'next/navigation';
import { getEvento, getEventos } from '@/lib/content';
import PaginaColecao from '@/components/pages/PáginaColecao';
import RepositoryBreadcrumbs from '@/components/shared/RepositoryBreadcrumbs';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ colecao: string }> }) {
  const colecao = getEvento((await params).colecao);
  if (!colecao) notFound();
  return pageMetadata(`/repositorio/colecoes/${colecao.slug}/`, colecao.nome,
    `Explore os jogos da coleção ${colecao.nome} no repositório da LAJE (CIn/UFPE).`, colecao.imagem);
}

export function generateStaticParams() {
  return getEventos().map(({ slug }) => ({ colecao: slug }));
}

// Página de detalhe de um evento

export default async function EventoPage({
  params
}: {
  params: Promise<{ colecao: string }>;
}) {
  const { colecao: slug } = await params;

  const colecao = getEvento(slug);

  if (!colecao) {
    notFound();
  }

  return <PaginaColecao colecao={colecao} breadcrumbs={<RepositoryBreadcrumbs section="colecoes" detail={colecao} />} />;
}
