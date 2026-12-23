// Importações

import { notFound } from 'next/navigation';
import { getJogo, getJogos } from '@/lib/content';
import PaginaJogo from '@/components/pages/PáginaJogo';
import RepositoryBreadcrumbs from '@/components/shared/RepositoryBreadcrumbs';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ jogo: string }> }) {
  const jogo = getJogo((await params).jogo);
  if (!jogo) notFound();
  return pageMetadata(`/repositorio/jogos/${jogo.slug}/`, jogo.nome,
    `Conheça ${jogo.nome} e confira os detalhes do jogo no repositório da LAJE (CIn/UFPE).`, jogo.imagem);
}

export function generateStaticParams() {
  return getJogos().map(({ slug }) => ({ jogo: slug }));
}

// Página de detalhe de um jogo

export default async function JogoPage({
  params
}: {
  params: Promise<{ jogo: string }>;
}) {
  const { jogo: slug } = await params;
  const jogo = getJogo(slug);

  if (!jogo) {
    notFound();
  }

  return <PaginaJogo jogo={jogo} breadcrumbs={<RepositoryBreadcrumbs section="jogos" detail={jogo} />} />;
}
