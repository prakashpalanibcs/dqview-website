/** JSON-LD for the /blog listing: CollectionPage, ItemList and BreadcrumbList. */
import { BLOG_LISTING } from "./blog-topics";
import type { BlogPostSummary } from "./content";

const SITE = "https://www.dekorvai.com";
const BLOG_URL = `${SITE}/blog`;

export function blogListingJsonLd(posts: BlogPostSummary[]): object {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${BLOG_URL}#webpage`,
        url: BLOG_URL,
        name: BLOG_LISTING.metaTitle,
        description: BLOG_LISTING.metaDescription,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE}/#website` },
        publisher: { "@id": "https://www.businesscoresolutions.com/#organization" },
        about: { "@id": `${SITE}/#software` },
        breadcrumb: { "@id": `${BLOG_URL}#breadcrumb` },
        mainEntity: { "@id": `${BLOG_URL}#list` },
      },
      {
        "@type": "ItemList",
        "@id": `${BLOG_URL}#list`,
        numberOfItems: posts.length,
        itemListElement: posts.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${BLOG_URL}/${post.slug}`,
          name: post.title,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${BLOG_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: BLOG_LISTING.breadcrumb, item: BLOG_URL },
        ],
      },
    ],
  };
}
