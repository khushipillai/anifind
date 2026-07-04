"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Star } from "lucide-react";
import clsx from "clsx";
import AnimeDetailSkeleton from "@/components/AnimeDetailSkeleton";
import { useAnimeDetails } from "@/hooks/useAnime";

export default function AnimeDetailPage() {
  const { id } = useParams();
  const { data: anime, isLoading, isError, error } = useAnimeDetails(id);

  if (isLoading) {
    return <AnimeDetailSkeleton />;
  }

  if (isError || !anime) {
    return (
      <div className="flex min-h-full flex-col items-center justify-center gap-4 bg-zinc-950 px-4 text-center">
        <p className="text-lg text-red-300">
          {error?.message ?? "Anime not found."}
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-violet-500/50 hover:text-violet-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Search
        </Link>
      </div>
    );
  }

  const posterUrl =
    anime.images?.jpg?.large_image_url ?? anime.images?.jpg?.image_url;
  const backdropUrl = anime.images?.jpg?.large_image_url ?? posterUrl;
  const score = anime.score != null ? anime.score.toFixed(1) : "N/A";
  const year = anime.year ?? anime.aired?.prop?.from?.year;
  const trailerEmbed =
    anime.trailer?.embed_url ??
    (anime.trailer?.youtube_id
      ? `https://www.youtube.com/embed/${anime.trailer.youtube_id}`
      : null);

  return (
    <div className="min-h-full bg-zinc-950 text-zinc-100">
      {/* Cinematic backdrop */}
      <div className="relative h-64 overflow-hidden sm:h-80 lg:h-96">
        {backdropUrl && (
          <Image
            src={backdropUrl}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-top blur-2xl scale-110 opacity-40"
            aria-hidden
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/20 via-zinc-950/70 to-zinc-950" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <Link
          href="/"
          className={clsx(
            "mb-8 inline-flex items-center gap-2 rounded-lg border border-zinc-800",
            "bg-zinc-900/80 px-4 py-2.5 text-sm font-medium text-zinc-300 backdrop-blur-sm",
            "transition-all hover:border-violet-500/50 hover:text-violet-300 hover:shadow-lg hover:shadow-violet-500/5"
          )}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Search
        </Link>

        <div className="-mt-32 flex flex-col gap-10 lg:-mt-40 lg:flex-row lg:items-start">
          {/* Poster */}
          <div className="mx-auto w-full max-w-xs shrink-0 lg:mx-0">
            <div className="relative aspect-[2/3] overflow-hidden rounded-2xl border border-zinc-800/80 shadow-2xl shadow-black/60 ring-1 ring-white/5">
              {posterUrl ? (
                <Image
                  src={posterUrl}
                  alt={anime.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 320px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-zinc-900 text-zinc-600">
                  No image
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-1 flex-col gap-6 pt-4 lg:pt-8">
            <header>
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {anime.title}
              </h1>
              {anime.title_english && anime.title_english !== anime.title && (
                <p className="mt-2 text-lg text-zinc-400">{anime.title_english}</p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-sm font-semibold text-amber-400">
                  <Star className="h-4 w-4 fill-amber-400" />
                  {score}
                </div>
                {year && (
                  <span className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-sm text-zinc-400">
                    {year}
                  </span>
                )}
                {anime.episodes != null && (
                  <span className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-sm text-zinc-400">
                    {anime.episodes} episodes
                  </span>
                )}
              </div>
            </header>

            {anime.genres?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {anime.genres.map((genre) => (
                  <span
                    key={genre.mal_id}
                    className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            {anime.synopsis && (
              <section>
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-zinc-500">
                  Synopsis
                </h2>
                <p className="max-w-3xl text-base leading-relaxed text-zinc-300">
                  {anime.synopsis}
                </p>
              </section>
            )}

            {trailerEmbed && (
              <section>
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-zinc-500">
                  Trailer
                </h2>
                <div className="aspect-video w-full max-w-2xl overflow-hidden rounded-xl border border-zinc-800 shadow-2xl shadow-black/40 ring-1 ring-white/5">
                  <iframe
                    src={trailerEmbed}
                    title={`${anime.title} trailer`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
