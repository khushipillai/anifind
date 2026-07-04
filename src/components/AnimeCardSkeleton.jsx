import clsx from "clsx";

export default function AnimeCardSkeleton() {
  return (
    <div
      className={clsx(
        "flex flex-col overflow-hidden rounded-xl border border-zinc-800",
        "bg-zinc-900/80"
      )}
    >
      <div className="aspect-[2/3] w-full animate-pulse bg-zinc-800" />
      <div className="flex flex-col gap-2 p-4">
        <div className="h-4 w-full animate-pulse rounded bg-zinc-800" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-zinc-800" />
        <div className="mt-2 h-3 w-12 animate-pulse rounded bg-zinc-800" />
      </div>
    </div>
  );
}
