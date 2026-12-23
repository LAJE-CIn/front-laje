// Importações
import ContentContainer from '@/components/shared/ContentContainer';
import PageContainer from '@/components/shared/PageContainer';
import BotãoOpção from '@/components/ui/BotãoOpção';
import { getJogosEmDestaque, getEventosOrdenados, resumirCartao } from '@/lib/content';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/repositorio/', 'Repositório', 'Explore os jogos e as coleções do repositório da LAJE (CIn/UFPE).');

export default function RepositorioPage() {
  const jogos = getJogosEmDestaque();
  const colecoes = getEventosOrdenados().map(resumirCartao);

  const botãoJogo = {
    texto: 'Jogos',
    cor: 'bg-[#A7A7FF]',
    path: '/repositorio/jogos'
  };

  const botãoColecoes = {
    texto: 'Coleções',
    cor: 'bg-[#F7FF88]',
    path: '/repositorio/colecoes'
  };

  return (
    <PageContainer className="flex flex-col gap-10">
      {/* Banner de atalho para as seções principais */}
      <section className="min-h-[65vh] sm:min-h-[75vh] flex flex-col justify-center">
            <div className="flex flex-col md:flex-row justify-center items-center gap-6 bg-gray-900 rounded-xl p-6 sm:p-10 shadow-xl">
              <div className="flex flex-col items-center gap-3 w-full md:w-1/2">
                <BotãoOpção
                  texto={botãoJogo.texto}
                  cor={botãoJogo.cor}
                  path={botãoJogo.path}
                />
                <p className="text-gray-300 text-sm sm:text-base text-center max-w-xs font-sans">
                 jogos individuais
                </p>
              </div>

              <div className="hidden md:block w-px h-24 bg-gray-700" />

              <div className="flex flex-col items-center gap-3 w-full md:w-1/2">
                <BotãoOpção
                  texto={botãoColecoes.texto}
                  cor={botãoColecoes.cor}
                  path={botãoColecoes.path}
                />
                <p className="text-gray-300 text-sm sm:text-base text-center max-w-xs font-sans">
                  coleções de jogos, gamejams e eventos
                </p>
              </div>
            </div>
          </section>
    </PageContainer>
  );
}
