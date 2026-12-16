import { getEventosOrdenados, resumirConteudo } from '@/lib/content';
import PaginaFeed from '@/components/pages/PáginaFeed';

export default function ColecoesPage() {
  const content = getEventosOrdenados().map(resumirConteudo);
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
