import type { ReactElement } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CaseStudyBreadcrumb } from "@/components/case-studies/case-study-sections";
import { BLOG_INDUSTRY_LINKS, BLOG_LISTING, BLOG_TOPICS } from "@/lib/blog-topics";
import type { BlogPostSummary } from "@/lib/content";

export const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light";

export function BlogHero({ summary }: { summary: string }): ReactElement {
  return (
    <section className="relative overflow-hidden pb-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 -right-24 h-[620px] w-[760px] bg-[radial-gradient(closest-side,rgba(139,92,246,0.22),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-6 pt-6 text-center">
        <CaseStudyBreadcrumb
          items={[{ label: "Home", href: "/" }, { label: BLOG_LISTING.breadcrumb }]}
        />
        <h1 className="mx-auto mt-6 max-w-[20ch] text-4xl font-extrabold leading-[1.08] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
          {BLOG_LISTING.title}
        </h1>
        <p className="mx-auto mt-5 max-w-[60ch] text-lg text-gray-300">{BLOG_LISTING.lede}</p>
        <p className="mt-4 text-sm text-gray-400">{summary}</p>
      </div>
    </section>
  );
}

interface BlogTopicTilesProps {
  posts: BlogPostSummary[];
  activeTopic: string;
  onSelect: (topic: string) => void;
}

export function BlogTopicTiles({ posts, activeTopic, onSelect }: BlogTopicTilesProps): ReactElement {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
      {BLOG_TOPICS.map((topic) => {
        const isActive = topic.key === activeTopic;
        const articleCount = posts.filter((post) => post.topic === topic.key).length;
        return (
          <button
            key={topic.key}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(isActive ? "" : topic.key)}
            className={`flex cursor-pointer flex-col rounded-2xl border p-4 text-left transition-colors sm:p-6 ${FOCUS_RING} ${
              isActive
                ? "border-accent bg-accent/15"
                : "border-white/10 bg-surface hover:border-accent/50"
            }`}
          >
            <span className="text-[15px] font-extrabold text-white sm:text-lg">{topic.label}</span>
            <span className="mt-2 hidden flex-1 text-sm leading-relaxed text-gray-300 sm:block">
              {topic.description}
            </span>
            <span className="mt-2 inline-flex items-center gap-1 text-[13px] font-bold text-accent-light sm:mt-4">
              {articleCount} articles
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function BlogIndustryLinks(): ReactElement {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-sm text-gray-400">
      {BLOG_LISTING.industriesLabel}
      {BLOG_INDUSTRY_LINKS.map((industry) => (
        <Link
          key={industry.href}
          href={industry.href}
          className={`inline-flex min-h-11 items-center rounded-full border border-white/10 px-4 font-semibold text-gray-300 transition-colors hover:border-accent hover:text-white ${FOCUS_RING}`}
        >
          {industry.label}
        </Link>
      ))}
    </div>
  );
}

export function BlogCard({ post, hidden }: { post: BlogPostSummary; hidden: boolean }): ReactElement {
  const topic = BLOG_TOPICS.find((option) => option.key === post.topic);
  const subtopic = topic?.subtopics.find((option) => option.key === post.subtopic);
  return (
    <Link
      href={`/blog/${post.slug}`}
      hidden={hidden}
      prefetch={false}
      className={`group flex flex-col rounded-2xl border border-white/10 bg-surface p-5 transition-[border-color,transform] duration-200 hover:border-accent/50 motion-safe:hover:-translate-y-0.5 ${FOCUS_RING}`}
    >
      {topic && (
        <span className="text-xs font-bold uppercase tracking-wide text-accent-light">
          {topic.label}
          {subtopic && (
            <span className="font-semibold normal-case tracking-normal text-gray-400">
              {" "}
              · {subtopic.label}
            </span>
          )}
        </span>
      )}
      <h3 className="mt-2.5 mb-2 font-bold leading-snug text-white text-balance">{post.title}</h3>
      <p className="flex-1 text-sm leading-relaxed text-gray-300">{post.excerpt}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-white transition-colors group-hover:text-accent-light">
        {BLOG_LISTING.readMore}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </Link>
  );
}
