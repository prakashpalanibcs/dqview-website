import type { BlogPostSummary } from "./content";

export interface BlogFilters {
  topic: string;
  subtopic: string;
  team: string;
}

export const NO_BLOG_FILTERS: BlogFilters = { topic: "", subtopic: "", team: "" };

/** Reads the filters from the page address, so a filtered list can be shared. */
export function readBlogFilters(params: URLSearchParams): BlogFilters {
  return {
    topic: params.get("topic") ?? "",
    subtopic: params.get("sub") ?? "",
    team: params.get("team") ?? "",
  };
}

export function blogFiltersToQuery(filters: BlogFilters): string {
  const params = new URLSearchParams();
  if (filters.topic) params.set("topic", filters.topic);
  if (filters.subtopic) params.set("sub", filters.subtopic);
  if (filters.team) params.set("team", filters.team);
  return params.toString();
}

export function matchesBlogFilters(
  post: BlogPostSummary,
  filters: BlogFilters,
  searchText: string,
): boolean {
  if (filters.topic && post.topic !== filters.topic) return false;
  if (filters.subtopic && post.subtopic !== filters.subtopic) return false;
  if (filters.team && !post.teams.includes(filters.team)) return false;

  const wanted = searchText.trim().toLowerCase();
  return `${post.title} ${post.excerpt}`.toLowerCase().includes(wanted);
}
