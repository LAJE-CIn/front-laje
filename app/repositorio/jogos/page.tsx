import PaginaFeed from '@/components/pages/PáginaFeed';
import { getJogos, resumirConteudo } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import RepositoryBreadcrumbs from '@/components/shared/RepositoryBreadcrumbs';

export const metadata = pageMetadata('/repositorio/jogos/', 'Jogos', 'Conheça os jogos do repositório da LAJE (CIn/UFPE).');

export default function JogosPage() {
  const content = getJogos().map(resumirConteudo);
  const categorias = Array.from(new Set(content.map((evento) => evento.tipo)));

  const tiposBusca = ['Nome', 'Engine', 'Autor'];

  return (
    <PaginaFeed
      breadcrumbs={<RepositoryBreadcrumbs section="jogos" />}
      nome="jogos"
      posts={content}
      tipos={tiposBusca}
      categorias={categorias}
      ordenarCategoriasPorQuantidade
      basePath="/repositorio/jogos"
    />
  );
}
