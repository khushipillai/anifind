import { useQuery } from "@tanstack/react-query";

/**
 * Fetches anime results from the Jikan API.
 * @param {string} query - Search term
 * @returns {Promise<Array>}
 */
async function fetchAnime(query) {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const response = await fetch(
    `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(trimmed)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch anime. Please try again.");
  }

  const json = await response.json();
  return json.data ?? [];
}

/**
 * Custom hook for debounced anime search via TanStack Query.
 * @param {string} query - Debounced search term
 */
export function useAnime(query) {
  const trimmed = query.trim();

  return useQuery({
    queryKey: ["anime", trimmed],
    queryFn: () => fetchAnime(trimmed),
    enabled: trimmed.length > 0,
    staleTime: 1000 * 60 * 5,
  });
}

/**
 * Fetches full anime details from the Jikan API.
 * @param {string | number} id - MAL anime ID
 * @returns {Promise<Object>}
 */
async function fetchAnimeDetails(id) {
  const response = await fetch(`https://api.jikan.moe/v4/anime/${id}/full`);

  if (!response.ok) {
    throw new Error("Failed to fetch anime details. Please try again.");
  }

  const json = await response.json();
  return json.data;
}

/**
 * Custom hook for fetching full anime details via TanStack Query.
 * @param {string | number | undefined} id - MAL anime ID from the URL
 */
export function useAnimeDetails(id) {
  return useQuery({
    queryKey: ["anime", "details", id],
    queryFn: () => fetchAnimeDetails(id),
    enabled: Boolean(id),
    staleTime: 1000 * 60 * 10,
  });
}
