import 'server-only';
import { eventos, jogos } from '#site/content';
import type { Evento, Jogo } from '#site/content';

export type CartaoConteudo = Pick<Evento, 'slug' | 'nome' | 'imagem' | 'fundoDaCapa'>;
export type ResumoConteudo = CartaoConteudo &
  Pick<Evento, 'dataPublicacao'> &
  Pick<Partial<Jogo>, 'engine'> & { tipo: string; authors?: string[] };
export type JogoDaColecao = CartaoConteudo & { relevancia: number };
export type Colecao = Omit<Evento, 'jogos'> & { jogos: JogoDaColecao[] };

export function resumirCartao({ slug, nome, imagem, fundoDaCapa }: CartaoConteudo): CartaoConteudo {
  return { slug, nome, imagem, fundoDaCapa };
}

export function resumirConteudo(conteudo: Evento | Jogo): ResumoConteudo {
  return {
    ...resumirCartao(conteudo),
    tipo: conteudo.tipo,
    dataPublicacao: conteudo.dataPublicacao,
    ...('authors' in conteudo
      ? { engine: conteudo.engine, authors: conteudo.authors.map(({ nome }) => nome) }
      : {})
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

export function getJogosEmDestaque(): CartaoConteudo[] {
  const agora = Date.now();
  const datasPorEvento = new Map<string, number>();
  for (const evento of eventos) {
    const data = Date.parse(evento.dataPublicacao);
    if (data <= agora) datasPorEvento.set(evento.slug, data);
  }

  return jogos
    .map((jogo) => {
      let dataEvento = -Infinity;
      let relevancia = 0;
      for (const vinculo of jogo.eventos) {
        const data = datasPorEvento.get(vinculo.slug);
        if (data === undefined || data < dataEvento) continue;
        if (data > dataEvento || vinculo.relevancia > relevancia) {
          dataEvento = data;
          relevancia = vinculo.relevancia;
        }
      }
      return { jogo, dataEvento, relevancia };
    })
    .sort((a, b) =>
      b.dataEvento - a.dataEvento ||
      b.relevancia - a.relevancia ||
      b.jogo.dataPublicacao.localeCompare(a.jogo.dataPublicacao)
    )
    .map(({ jogo }) => resumirCartao(jogo));
}

export function getJogo(slug: string): Jogo | undefined {
  return jogos.find((jogo) => jogo.slug === slug);
}
