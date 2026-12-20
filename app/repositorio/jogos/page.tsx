import PaginaFeed from '@/components/pages/PáginaFeed';
import { getJogos, resumirConteudo } from '@/lib/content';

export default function JogosPage() {
  const content = getJogos().map(resumirConteudo);
  const categorias = Array.from(new Set(content.map((evento) => evento.tipo)));

  const tiposBusca = ['Nome', 'Engine', 'Autor'];

  return (
    <PaginaFeed
      nome="jogos"
      posts={content}
      tipos={tiposBusca}
      categorias={categorias}
      basePath="/repositorio/jogos"
    />
  );
}
