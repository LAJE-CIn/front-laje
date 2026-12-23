'use client';

// Importações
import Link from 'next/link';
import { useState } from 'react';
import PlaceholderTBD from './PlaceholderTBD';

// Card para fotos dos jogos/eventos
interface ContentCardProps {
  slug: string;
  cover: string;
  fundoDaCapa?: string;
  nome: string;
  basePath: string;
}

export default function ContentCard({
  slug,
  cover,
  fundoDaCapa,
  nome,
  basePath
}: ContentCardProps) {
  const [imgError, setImgError] = useState(false);
  const isMock = cover?.includes('/assets/mock/');
  const showImage = Boolean(cover && cover.trim() !== '' && !isMock && !imgError);
  const capaInteira = showImage && Boolean(fundoDaCapa);

  return (
    <Link
      href={`${basePath}/${slug}`}
      style={capaInteira ? { backgroundColor: fundoDaCapa } : undefined}
      className="group relative flex flex-col justify-end w-full max-w-xs sm:max-w-sm mx-auto h-full min-h-[200px] max-h-[320px] rounded-xl border-2 border-black overflow-hidden transition-all duration-300 ease-in-out active:scale-95 hover:cursor-pointer shadow-md hover:shadow-xl"
    >
      {showImage ? (
        <div
          className={capaInteira ? 'relative min-h-0 flex-1' : 'absolute inset-0'}
        >
          <img
            src={cover}
            alt={nome}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className={`absolute inset-0 w-full h-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02] ${capaInteira ? 'object-contain p-2 sm:p-3' : 'object-cover'}`}
          />
        </div>
      ) : (
        <div className="absolute inset-0 w-full h-full">
          <PlaceholderTBD seed={slug || nome} />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-300 opacity-100 lg:opacity-80 lg:group-hover:opacity-100" />

      <p className="relative z-10 p-3 sm:p-4 text-center text-white font-bold text-base sm:text-lg lg:text-xl drop-shadow-md">
        {nome}
      </p>
    </Link>
  );
}

