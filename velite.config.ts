import { mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import sharp from 'sharp';
import { defineConfig, s } from 'velite';

const assetBase = '/generated-assets/';
const sourceBase = '/assets/';
const fundoDaCapa = s.string().regex(/^#[0-9a-f]{6}$/i).optional();

async function writeWebp(source: string, outputDir: string, maxSize: number) {
  const filename = `optimized/${source}.webp`;
  const destination = join(outputDir, filename);
  await mkdir(dirname(destination), { recursive: true });
  await sharp(join('assets', source))
    .autoOrient()
    .resize(maxSize, maxSize, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 85 })
    .toFile(destination);
  return `${assetBase}${filename}`;
}

export default defineConfig({
  root: 'content',
  output: {
    data: '.velite',
    assets: 'public/generated-assets',
    base: assetBase,
    name: '[name]-[hash:6].[ext]',
    clean: true
  },
  // Caso a quantidade de collections seja maior a gente pode criar um arquivo separado.
  collections: {
    eventos: {
      name: 'Evento',
      pattern: 'eventos/**/*.mdx',
      schema: s.object({
        slug: s.string(),
        nome: s.string().max(99),
        imagem: s.string(),
        fundoDaCapa,
        jogos: s.array(s.any()).default([]),
        dataPublicacao: s.isodate(),
        dataFim: s.isodate(),
        tipo: s.enum([
          'Eventos',
          'GameJams',
          'Jogos de IP',
          'Processos Seletivos',
          'Outros'
        ]),
        body: s.mdx()
      })
    },
    jogos: {
      name: 'Jogo',
      pattern: 'jogos/**/*.mdx',
      schema: s.object({
        slug: s.string(),
        nome: s.string().trim().max(99),
        imagem: s.string(),
        fundoDaCapa,
        dataPublicacao: s.isodate(),
        eventos: s
          .array(
            s.object({
              slug: s.string(),
              relevancia: s.number().min(0)
            })
          )
          .default([]),
        tipo: s.string().trim().toLowerCase(),
        body: s.mdx(),
        engine: s.string().trim().toLowerCase().optional(),
        authors: s
          .array(
            s
              .union([
                s.string().trim().min(1),
                s.object({
                  nome: s.string().trim().min(1),
                  link: s.string().trim().url().refine((link) => link.startsWith('https://')).optional()
                })
              ])
              .transform((author): { nome: string; link?: string } =>
                typeof author === 'string' ? { nome: author } : author
              )
          )
          .default([]),
        inspiracoes: s.array(s.string().trim().min(1)).default([]),
        link: s.string().trim().optional(),
        repo: s.enum(['git', 'itch']).optional(),
        github: s.string().trim().optional(),
        itch: s.string().trim().optional()
      })
    }
  },
  prepare: async (collections, { config }) => {
    const outputDir = config.output.assets;
    await writeWebp('backgrounds/laje_pessoas_01.png', outputDir, 1920);
    await writeWebp('backgrounds/lajesite-Prancheta 4-poster.png', outputDir, 1920);
    await writeWebp('backgrounds/Prancheta 2@2x.png', outputDir, 1920);

    const urls = new Map<string, string>();
    for (const items of [collections.eventos, collections.jogos]) {
      for (const [index, item] of items.entries()) {
        const source = item.imagem;
        if (!source.startsWith(sourceBase) || !/\.(png|jpe?g)$/i.test(source)) continue;

        let url = urls.get(source);
        if (url === undefined) {
          url = await writeWebp(source.slice(sourceBase.length), outputDir, 960);
          urls.set(source, url);
        }
        // Velite reuses parsed records across rebuilds, so leave the source record intact.
        items[index] = { ...item, imagem: url };
      }
    }
  }
});
