// Importações

import { notFound } from 'next/navigation';
import { getJogo, getJogos } from '@/lib/content';
import PaginaJogo from '@/components/pages/PáginaJogo';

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

  return <PaginaJogo jogo={jogo} />;
}
