import type { ReactElement } from "react";
import { BLOG_LISTING, BLOG_TEAMS, BLOG_TOPICS } from "@/lib/blog-topics";
import type { BlogFilters } from "@/lib/blog-filters";
import type { BlogPostSummary } from "@/lib/content";
import { FOCUS_RING } from "./blog-sections";

const FIELD_STYLE = `min-h-11 w-full rounded-xl border border-white/10 bg-surface px-3.5 py-2.5 text-base text-white sm:text-sm ${FOCUS_RING}`;

interface ChipProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

function Chip({ label, isActive, onClick }: ChipProps): ReactElement {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`min-h-11 cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${FOCUS_RING} ${
        isActive
          ? "border-accent bg-accent/15 text-white"
          : "border-white/10 bg-surface text-gray-300 hover:border-white/25 hover:text-white"
      }`}
    >
      {label}
    </button>
  );
}

interface BlogFilterBarProps {
  posts: BlogPostSummary[];
  filters: BlogFilters;
  searchText: string;
  onFiltersChange: (filters: BlogFilters) => void;
  onSearchChange: (searchText: string) => void;
}

/** Topic chips, the sub-topics of the chosen topic, search and team filter. */
export default function BlogFilterBar({
  posts,
  filters,
  searchText,
  onFiltersChange,
  onSearchChange,
}: BlogFilterBarProps): ReactElement {
  const activeTopic = BLOG_TOPICS.find((topic) => topic.key === filters.topic);
  const selectTopic = (topic: string): void =>
    onFiltersChange({ ...filters, topic, subtopic: "" });
  const selectSubtopic = (subtopic: string): void => onFiltersChange({ ...filters, subtopic });

  return (
    <>
      <div role="group" aria-label={BLOG_LISTING.topicFilterLabel} className="mb-6 flex flex-wrap justify-center gap-2.5">
        <Chip
          label={BLOG_LISTING.allTopics}
          isActive={!filters.topic}
          onClick={() => selectTopic("")}
        />
        {BLOG_TOPICS.map((topic) => (
          <Chip
            key={topic.key}
            label={topic.label}
            isActive={topic.key === filters.topic}
            onClick={() => selectTopic(topic.key)}
          />
        ))}
      </div>

      {activeTopic && (
        <div role="group" aria-label={`${activeTopic.label} sub-topics`} className="mb-6 flex flex-wrap justify-center gap-2.5">
          <Chip
            label={`All ${activeTopic.label}`}
            isActive={!filters.subtopic}
            onClick={() => selectSubtopic("")}
          />
          {activeTopic.subtopics.map((subtopic) => {
            const articleCount = posts.filter((post) => post.subtopic === subtopic.key).length;
            return (
              <Chip
                key={subtopic.key}
                label={`${subtopic.label} (${articleCount})`}
                isActive={subtopic.key === filters.subtopic}
                onClick={() => selectSubtopic(subtopic.key)}
              />
            );
          })}
        </div>
      )}

      <div className="mb-3.5 grid gap-3 sm:grid-cols-[1fr_260px]">
        <input
          type="search"
          aria-label={BLOG_LISTING.searchLabel}
          placeholder={BLOG_LISTING.searchPlaceholder}
          value={searchText}
          onChange={(event) => onSearchChange(event.target.value)}
          className={`${FIELD_STYLE} placeholder:text-gray-400`}
        />
        <select
          aria-label={BLOG_LISTING.teamLabel}
          value={filters.team}
          onChange={(event) => onFiltersChange({ ...filters, team: event.target.value })}
          className={`${FIELD_STYLE} [color-scheme:dark]`}
        >
          <option value="">{BLOG_LISTING.allTeams}</option>
          {BLOG_TEAMS.map((team) => (
            <option key={team.key} value={team.key}>
              {team.label}
            </option>
          ))}
        </select>
      </div>
    </>
  );
}
