"use client";

import { useEffect, useState } from "react";
import { Search, Sparkles } from "lucide-react";
import clsx from "clsx";
import AnimeCard from "@/components/AnimeCard";
import AnimeCardSkeleton from "@/components/AnimeCardSkeleton";
import { useAnime } from "@/hooks/useAnime";

export default function Home() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const { data: animeList = [], isLoading, isError, error } = useAnime(debouncedSearch);

  const hasQuery = debouncedSearch.trim().length > 0;
  const showEmpty = hasQuery && !isLoading && !isError && animeList.length === 0;

  return (
    <div className="min-h-full bg-zinc-950 text-zinc-100">
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-10 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-300">
            <Sparkles className="h-4 w-4" />
            Anime Discovery Engine
          </div>
          <h1 className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
            AniFind
          </h1>
          <p className="mt-3 text-zinc-400">
            Search thousands of anime titles powered by the Jikan API
          </p>
        </header>

        <div className="relative mx-auto mb-10 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search anime… e.g. Naruto, One Piece"
            className={clsx(
              "w-full rounded-xl border border-zinc-800 bg-zinc-900 py-3.5 pl-12 pr-4",
              "text-zinc-100 placeholder:text-zinc-500",
              "outline-none transition-colors focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20"
            )}
          />
        </div>

        {!hasQuery && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Search className="mb-4 h-12 w-12 text-zinc-700" />
            <p className="text-lg text-zinc-500">Start typing to discover anime</p>
          </div>
        )}

        {isError && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-6 py-4 text-center text-red-300">
            {error?.message ?? "Something went wrong."}
          </div>
        )}

        {showEmpty && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-lg text-zinc-400">
              No results for &ldquo;{debouncedSearch}&rdquo;
            </p>
            <p className="mt-1 text-sm text-zinc-600">Try a different search term</p>
          </div>
        )}

        {(isLoading || animeList.length > 0) && hasQuery && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {isLoading
              ? Array.from({ length: 10 }).map((_, i) => <AnimeCardSkeleton key={i} />)
              : animeList.map((anime) => (
                  <AnimeCard key={anime.mal_id} anime={anime} />
                ))}
          </div>
        )}
      </main>
    </div>
  );
}
