import { getEventosOrdenados, resumirConteudo } from '@/lib/content';
import PaginaFeed from '@/components/pages/PáginaFeed';
import { pageMetadata } from '@/lib/seo';
import RepositoryBreadcrumbs from '@/components/shared/RepositoryBreadcrumbs';

export const metadata = pageMetadata('/repositorio/colecoes/', 'Coleções', 'Explore coleções de jogos por evento no repositório da LAJE (CIn/UFPE).');

export default function ColecoesPage() {
  const content = getEventosOrdenados().map(resumirConteudo);
  const categoriasEmOrdem = ['Eventos', 'GameJams', 'Processos Seletivos', 'Jogos de IP', 'Outros'];
  const categoriasFiltradas = categoriasEmOrdem.filter((categoria) => content.some((evento) => evento.tipo === categoria));
  const tiposBusca = ['Nome'];

  return (
    <PaginaFeed
      breadcrumbs={<RepositoryBreadcrumbs section="colecoes" />}
      nome="Coleções"
      tipos={tiposBusca}
      posts={content}
      categorias={categoriasFiltradas}
      basePath="/repositorio/colecoes"
    />
  );
}
