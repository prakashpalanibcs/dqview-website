import type { ReactElement } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogListing from "@/components/blog/BlogListing";
import { BlogHero } from "@/components/blog/blog-sections";
import { CaseStudyBand, JsonLd } from "@/components/case-studies/case-study-sections";
import { blogListingJsonLd } from "@/lib/blog-schema";
import { BLOG_LISTING, BLOG_TOPICS } from "@/lib/blog-topics";
import { getBlogPosts, type BlogPost, type BlogPostSummary } from "@/lib/content";

export const metadata: Metadata = {
  title: BLOG_LISTING.metaTitle,
  description: BLOG_LISTING.metaDescription,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    siteName: "deKorvai",
    title: BLOG_LISTING.metaTitle,
    description: BLOG_LISTING.metaDescription,
    url: "/blog",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: BLOG_LISTING.metaTitle,
    description: BLOG_LISTING.metaDescription,
  },
};

/** Leaves the article body out, so the browser does not download every post. */
function toSummary({ slug, title, excerpt, topic, subtopic, teams }: BlogPost): BlogPostSummary {
  return { slug, title, excerpt, topic, subtopic, teams };
}

function describeBlog(posts: BlogPost[]): string {
  const lastUpdated = new Date(posts[0].publishedAt).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return `${posts.length} articles · ${BLOG_TOPICS.length} topics · Updated ${lastUpdated}`;
}

export default function BlogIndexRoute(): ReactElement {
  const posts = getBlogPosts();
  const summaries = posts.map(toSummary);

  return (
    <>
      <JsonLd data={blogListingJsonLd(summaries)} />
      <Navbar />
      <main className="pt-28">
        <BlogHero summary={describeBlog(posts)} />
        <BlogListing posts={summaries} />
        <CaseStudyBand
          title={BLOG_LISTING.bandTitle}
          text={BLOG_LISTING.bandText}
          cta={BLOG_LISTING.bandCta}
        />
      </main>
      <Footer />
    </>
  );
}
