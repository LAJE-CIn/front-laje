'use server';

import { getEventosOrdenados } from '@/lib/content';
import PaginaFeed from '@/components/pages/PáginaFeed';

export default async function ColecoesPage() {
  const content = await getEventosOrdenados();
  const categoriasEmOrdem = ['Eventos', 'GameJams', 'Processos Seletivos', 'Jogos de IP', 'Outros'];
  const categoriasFiltradas = categoriasEmOrdem.filter((categoria) => content.some((evento) => evento.tipo === categoria));
  const tiposBusca = ['Nome'];

  return (
    <PaginaFeed
      nome="Coleções"
      tipos={tiposBusca}
      posts={content}
      categorias={categoriasFiltradas}
      basePath="/repositorio/colecoes"
    />
  );
}
