"use client";

import { Suspense, useRef, useState, type ReactElement } from "react";
import { useSearchParams } from "next/navigation";
import { pushAnalyticsEvent } from "@/lib/analytics";
import {
  blogFiltersToQuery,
  matchesBlogFilters,
  NO_BLOG_FILTERS,
  readBlogFilters,
  type BlogFilters,
} from "@/lib/blog-filters";
import { BLOG_INITIAL_COUNT, BLOG_LISTING } from "@/lib/blog-topics";
import type { BlogPostSummary } from "@/lib/content";
import BlogFilterBar from "./BlogFilterBar";
import { BlogCard, BlogIndustryLinks, BlogTopicTiles, FOCUS_RING } from "./blog-sections";

const SECONDARY_BUTTON = `inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-gray-300 transition-colors hover:border-white/30 hover:text-white ${FOCUS_RING}`;

function saveFiltersInAddress(filters: BlogFilters): void {
  const query = blogFiltersToQuery(filters);
  window.history.replaceState(null, "", query ? `/blog?${query}` : "/blog");
  pushAnalyticsEvent("blog_filter", {
    blog_topic: filters.topic || "all",
    blog_subtopic: filters.subtopic || "all",
    blog_team: filters.team || "all",
  });
}

function BlogBrowser({ posts, filters }: { posts: BlogPostSummary[]; filters: BlogFilters }): ReactElement {
  const [searchText, setSearchText] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const articlesRef = useRef<HTMLElement>(null);

  const matchingPosts = posts.filter((post) => matchesBlogFilters(post, filters, searchText));
  const isFiltered = blogFiltersToQuery(filters) !== "" || searchText.trim() !== "";
  const showsEveryMatch = isFiltered || isExpanded;
  const visiblePosts = showsEveryMatch ? matchingPosts : matchingPosts.slice(0, BLOG_INITIAL_COUNT);
  const visibleSlugs = new Set(visiblePosts.map((post) => post.slug));

  const selectTopicTile = (topic: string): void => {
    saveFiltersInAddress({ ...filters, topic, subtopic: "" });
    articlesRef.current?.scrollIntoView();
  };
  const clearFilters = (): void => {
    setSearchText("");
    saveFiltersInAddress(NO_BLOG_FILTERS);
  };

  return (
    <>
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-6 text-center text-3xl font-extrabold tracking-tight text-white">
            {BLOG_LISTING.topicsTitle}
          </h2>
          <BlogTopicTiles posts={posts} activeTopic={filters.topic} onSelect={selectTopicTile} />
          <BlogIndustryLinks />
        </div>
      </section>

      <section id="all-articles" ref={articlesRef} className="scroll-mt-28 pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-5 text-center text-3xl font-extrabold tracking-tight text-white">
            {BLOG_LISTING.articlesTitle}
          </h2>
          <BlogFilterBar
            posts={posts}
            filters={filters}
            searchText={searchText}
            onFiltersChange={saveFiltersInAddress}
            onSearchChange={setSearchText}
          />
          <p aria-live="polite" className="mb-5 text-center text-sm text-gray-400">
            Showing {visiblePosts.length} of {matchingPosts.length}{" "}
            {matchingPosts.length === 1 ? "article" : "articles"}
          </p>

          {/* Hidden cards stay in the HTML so search engines can follow every post. */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} hidden={!visibleSlugs.has(post.slug)} />
            ))}
          </div>

          {matchingPosts.length === 0 && (
            <div className="py-8 text-center">
              <p className="mb-5 text-gray-300">{BLOG_LISTING.noMatches}</p>
              <button type="button" onClick={clearFilters} className={SECONDARY_BUTTON}>
                {BLOG_LISTING.clearFilters}
              </button>
            </div>
          )}
          {visiblePosts.length < matchingPosts.length && (
            <div className="mt-8 text-center">
              <button type="button" onClick={() => setIsExpanded(true)} className={SECONDARY_BUTTON}>
                {BLOG_LISTING.showAll}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function BlogBrowserFromAddress({ posts }: { posts: BlogPostSummary[] }): ReactElement {
  const searchParams = useSearchParams();
  return <BlogBrowser posts={posts} filters={readBlogFilters(searchParams)} />;
}

/**
 * The address is only known in the browser, so the static page is built with
 * the unfiltered list and the filters are applied once it loads.
 */
export default function BlogListing({ posts }: { posts: BlogPostSummary[] }): ReactElement {
  return (
    <Suspense fallback={<BlogBrowser posts={posts} filters={NO_BLOG_FILTERS} />}>
      <BlogBrowserFromAddress posts={posts} />
    </Suspense>
  );
}
