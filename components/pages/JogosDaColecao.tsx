'use client';

import { useState } from 'react';
import Select from 'react-select';
import type { JogoDaColecao } from '@/lib/content';
import ContentCard from '../ui/ContentCard';

const opcoes = [
  { value: 'relevancia', label: 'Relevância' },
  { value: 'asc', label: 'Nome - A a Z' },
  { value: 'desc', label: 'Nome - Z a A' }
] as const;

type Opcao = (typeof opcoes)[number];

export default function JogosDaColecao({ jogos }: { jogos: JogoDaColecao[] }) {
  const [ordem, setOrdem] = useState<Opcao>(opcoes[0]);
  const jogosOrdenados = [...jogos].sort((a, b) => {
    switch (ordem.value) {
      case 'asc': return a.nome.localeCompare(b.nome);
      case 'desc': return b.nome.localeCompare(a.nome);
      case 'relevancia': return b.relevancia - a.relevancia;
    }
  });

  return (
    <div className="flex flex-col gap-10 border-2 border-black bg-white/50 rounded-sm p-6 shadow-2xl">
      <div className="flex flex-row justify-start items-center sm:items-center gap-4">
        <label htmlFor="colecao-sort" className="text-xl font-medium text-black tracking-wide">
          Ordenar por:
        </label>
        <Select<Opcao>
          inputId="colecao-sort"
          instanceId="colecao-sort"
          options={opcoes}
          value={ordem}
          onChange={(opcao) => { if (opcao) setOrdem(opcao); }}
          className="max-w-md"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {jogosOrdenados.map(({ slug, imagem, nome, fundoDaCapa }) => (
          <ContentCard
            key={slug}
            slug={slug}
            cover={imagem}
            fundoDaCapa={fundoDaCapa}
            nome={nome}
            basePath="/repositorio/jogos"
          />
        ))}
      </div>
    </div>
  );
}
