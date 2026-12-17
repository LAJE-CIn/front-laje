import 'server-only';
import { eventos, jogos } from '#site/content';
import type { Evento, Jogo } from '#site/content';

export type CartaoConteudo = Pick<Evento, 'slug' | 'nome' | 'imagem'>;
export type ResumoConteudo = CartaoConteudo &
  Pick<Evento, 'dataPublicacao'> &
  Pick<Partial<Jogo>, 'engine' | 'authors'> & { tipo: string };
export type JogoDaColecao = CartaoConteudo & { relevancia: number };
export type Colecao = Omit<Evento, 'jogos'> & { jogos: JogoDaColecao[] };

export function resumirCartao({ slug, nome, imagem }: CartaoConteudo): CartaoConteudo {
  return { slug, nome, imagem };
}

export function resumirConteudo(conteudo: Evento | Jogo): ResumoConteudo {
  return {
    ...resumirCartao(conteudo),
    tipo: conteudo.tipo,
    dataPublicacao: conteudo.dataPublicacao,
    ...('authors' in conteudo ? { engine: conteudo.engine, authors: conteudo.authors } : {})
  };
}

export function getEventosOrdenados() {
  return eventos.toSorted(
    (a, b) => Date.parse(a.dataPublicacao) - Date.parse(b.dataPublicacao)
  );
}

export function getEventos(): readonly Evento[] {
  return eventos;
}

export function getEvento(slug: string): Colecao | undefined {
  const evento = eventos.find((evento) => evento.slug === slug);
  if (!evento) return undefined;

  const relacionados: JogoDaColecao[] = [];
  for (const jogo of jogos) {
    const vinculo = jogo.eventos.find((relacao) => relacao.slug === slug);
    if (vinculo) {
      relacionados.push({ ...resumirCartao(jogo), relevancia: vinculo.relevancia });
    }
  }

  return { ...evento, jogos: relacionados };
}

export function getJogos(): readonly Jogo[] {
  return jogos;
}

export function getJogo(slug: string): Jogo | undefined {
  return jogos.find((jogo) => jogo.slug === slug);
}
