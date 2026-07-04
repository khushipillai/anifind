import clsx from "clsx";

export default function AnimeDetailSkeleton() {
  return (
    <div className="min-h-full bg-zinc-950">
      <div className="relative h-64 animate-pulse bg-zinc-900 sm:h-80" />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 h-10 w-36 animate-pulse rounded-lg bg-zinc-800" />

        <div className="flex flex-col gap-10 lg:flex-row">
          <div className="mx-auto w-full max-w-xs shrink-0">
            <div className="aspect-[2/3] w-full animate-pulse rounded-2xl bg-zinc-800 shadow-2xl" />
          </div>

          <div className="flex flex-1 flex-col gap-6">
            <div className="space-y-3">
              <div className="h-10 w-3/4 animate-pulse rounded-lg bg-zinc-800" />
              <div className="h-6 w-32 animate-pulse rounded-full bg-zinc-800" />
            </div>

            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="h-7 w-20 animate-pulse rounded-full bg-zinc-800"
                />
              ))}
            </div>

            <div className="space-y-2">
              <div className="h-4 w-full animate-pulse rounded bg-zinc-800" />
              <div className="h-4 w-full animate-pulse rounded bg-zinc-800" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-zinc-800" />
              <div className="h-4 w-4/6 animate-pulse rounded bg-zinc-800" />
            </div>

            <div
              className={clsx(
                "aspect-video w-full max-w-2xl animate-pulse rounded-xl bg-zinc-800"
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
