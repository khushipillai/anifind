import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import clsx from "clsx";

/**
 * @param {{ anime: { mal_id: number, title: string, images?: { jpg?: { image_url?: string } }, score?: number | null, year?: number | null, aired?: { prop?: { from?: { year?: number } } } } }} props
 */
export default function AnimeCard({ anime }) {
  const imageUrl = anime.images?.jpg?.image_url;
  const year = anime.year ?? anime.aired?.prop?.from?.year ?? "—";
  const score = anime.score != null ? anime.score.toFixed(1) : "N/A";

  return (
    <Link href={`/anime/${anime.mal_id}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 rounded-xl">
      <article
        className={clsx(
          "group flex flex-col overflow-hidden rounded-xl border border-zinc-800",
          "bg-zinc-900/80 shadow-lg shadow-black/20",
          "transition-all duration-300 hover:border-violet-500/50 hover:shadow-violet-500/10"
        )}
      >
        <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-800">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={anime.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-zinc-600">
              No image
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
          <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-zinc-950/80 px-2 py-1 text-xs font-medium text-amber-400 backdrop-blur-sm">
            <Star className="h-3 w-3 fill-amber-400" />
            {score}
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-1 p-4">
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-zinc-100 group-hover:text-violet-300 transition-colors">
            {anime.title}
          </h3>
          <p className="mt-auto text-xs text-zinc-500">{year}</p>
        </div>
      </article>
    </Link>
  );
}
