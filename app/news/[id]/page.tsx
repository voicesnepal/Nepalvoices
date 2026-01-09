import SocialShareBar from "@/app/components/SocialShareBar";
import { Inter } from "next/font/google";
import NewsImage from "../../components/NewsImage";
import {
  fetchPostBySlug,
  fetchRelatedPosts,
  fetchHomePagePosts,
  Post,
} from "../../../lib/wordpress";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

function decodeHtmlEntities(text: string | null): string {
  if (!text) return "";

  const decodedText = text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&rsquo;/g, "'")
    .replace(/&lsquo;/g, "'")
    .replace(/&rdquo;/g, '"')
    .replace(/&ldquo;/g, '"')
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&hellip;/g, "...");

  return decodedText;
}

function getCleanTitle(title: string | null): string {
  if (!title) return "Untitled Post";
  const decodedTitle = decodeHtmlEntities(title);
  return decodedTitle
    .replace(/\b\d+\/\d+\b/g, "")
    .replace(/\b\d+ of \d+\b/gi, "")
    .replace(/\[[^\]]*\]/g, "")
    .trim();
}

function extractImagesFromContent(content: string | null): string[] {
  if (!content) return [];
  const imageUrls: string[] = [];
  const imgRegex = /<img[^>]+src="([^">]+)"/g;
  let match;
  while ((match = imgRegex.exec(content)) !== null) {
    if (match[1]) {
      let imageUrl = match[1];
      if (imageUrl.startsWith("/")) {
        imageUrl = `https://news.nepalvoices.com${imageUrl}`;
      } else if (imageUrl.startsWith("//")) {
        imageUrl = `https:${imageUrl}`;
      } else if (!imageUrl.startsWith("http")) {
        imageUrl = `https://news.nepalvoices.com/${imageUrl}`;
      }
      imageUrls.push(imageUrl);
    }
  }
  return imageUrls;
}

export default async function NewsSlugPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const post = await fetchPostBySlug(id);
  if (!post) {
    return (
      <div
        className={`${inter.className} min-h-screen text-nepal-black w-full gradient-white-to-orange margin-auto `}
      >
        <div className="pt-32 md:pt-48 lg:pt-64"></div>
        <div className="flex items-center justify-center min-h-[60vh] w-full px-mobile-safe">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-nepal-black">Post Not Found</span>
            </h1>
            <p className="text-gray-600 mb-6">
              The article you're looking for doesn't exist.
            </p>
            <a
              href="/"
              className="inline-block bg-nepal-orange text-white px-6 py-3 rounded-lg hover:bg-[#d32a2a] transition-all font-bold"
            >
              Go Back Home
            </a>
          </div>
        </div>
        <div className="h-24 bg-transparent"></div>
      </div>
    );
  }

  const categorySlugs =
    post.categories?.nodes
      ?.map((cat) => cat?.slug)
      .filter((slug): slug is string => !!slug) ?? [];

  const metaCategorySlugs = ["featured-news", "latest-news"];
  const nonMetaCategorySlugs = categorySlugs.filter(
    (slug) => !metaCategorySlugs.includes(slug)
  );

  // Prefer "real" topical categories (e.g. politics, society) over meta flags.
  // If there are only meta categories or none, we'll fall back to trending posts.
  const selectedCategorySlug = nonMetaCategorySlugs[0] ?? undefined;

  let relatedPosts: Post[] = [];

  if (selectedCategorySlug) {
    relatedPosts = await fetchRelatedPosts(selectedCategorySlug, post.id);
  } else {
    const homePosts = await fetchHomePagePosts();
    relatedPosts = homePosts.trending
      .filter((p) => p.id !== post.id)
      .slice(0, 4);
  }

  const images = extractImagesFromContent(post.content);
  const featuredImageUrl = post.featuredImage?.node?.sourceUrl || null;

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div
      className={`${inter.className} min-h-screen text-nepal-black w-full border-2 border-blue-200 gradient-white-to-orange`}
    >
      <div className="pt-24 lg:pt-18"></div>

      <main
        className="w-full flex items-center justify-center"
        style={{ paddingTop: "var(--header-height)" }}
      >
        {featuredImageUrl && (
          <div className=" w-full mb-8 md:mb-12">
            <div className="\ w-full h-64 md:h-96 lg:h-[500px] xl:h-[600px] overflow-hidden">
              <NewsImage
                post={{
                  id: post.id,
                  title: post.title,
                  featuredImage: featuredImageUrl,
                  content: post.content,
                  images: images,
                }}
                images={images}
                className="w-full h-full object-cover"
                fallbackGradient="bg-gradient-to-br from-gray-200 to-gray-300"
              />
            </div>
          </div>
        )}

        <article className="w-full max-w-[1500px] mx-auto px-mobile-safe">
          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,2fr)_minmax(320px,380px)] gap-10 items-start">
            <div className="flex flex-col gap-8">
              <header className="flex flex-col gap-3 justify-center items-center text-center">
                <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-nepal-black">
                  {getCleanTitle(post.title)}
                </h1>

                <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 text-gray-600 text-sm md:text-base">
                  <time dateTime={post.date} className="font-medium">
                    {formattedDate}
                  </time>
                  {post.excerpt && (
                    <>
                      <span>•</span>
                      <p className="text-gray-700 italic line-clamp-2">
                        {decodeHtmlEntities(post.excerpt)
                          .replace(/<[^>]*>/g, "")
                          .substring(0, 150)}
                        ...
                      </p>
                    </>
                  )}
                </div>
              </header>

              <div className="bg-white/90 rounded-2xl shadow-md border border-gray-100 p-6 md:p-8">
                <div
                  className="prose prose-lg max-w-none text-gray-800"
                  dangerouslySetInnerHTML={{
                    __html: post.content || "<p>No content available.</p>",
                  }}
                  style={{
                    lineHeight: "1.8",
                    fontSize: "1.125rem",
                  }}
                />
              </div>

              <div className="border-t border-gray-300 pt-4">
                <a
                  href="/"
                  className="inline-flex items-center gap-2 text-nepal-orange hover:text-[#d32a2a] font-semibold transition-colors duration-300"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                  </svg>
                  Back to Home
                </a>
              </div>
            </div>

            <aside className="flex flex-col gap-6 w-full">
              <div className="space-y-4">
                <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-4">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                    Advertisement
                  </div>
                  <div className="aspect-4/5 w-full rounded-lg bg-linear-to-br from-gray-100 via-white to-gray-100 border border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-sm">
                    Ad space 300x380
                  </div>
                </div>
                <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-4">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                    Sponsored
                  </div>
                  <div className="aspect-2/1 w-full rounded-lg bg-linear-to-br from-gray-100 via-white to-gray-100 border border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-sm">
                    Banner 728x90
                  </div>
                </div>
              </div>

              {relatedPosts.length > 0 && (
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-semibold text-nepal-black">
                      Related News
                    </h2>
                    <span className="text-[11px] text-gray-500">
                      {relatedPosts.length} stories
                    </span>
                  </div>

                  <div className="flex flex-col divide-y divide-gray-100">
                    {relatedPosts.map((item) => {
                      const featured =
                        item.featuredImage?.node?.sourceUrl || null;
                      const fromContent =
                        extractImagesFromContent(item.content)[0] || null;
                      const image = featured || fromContent;
                      return (
                        <a
                          key={item.id}
                          href={`/news/${item.slug}`}   
                          className="group flex gap-3 py-3 items-start"
                        >
                          <div className="w-20 h-16 rounded-md overflow-hidden bg-gray-100 shrink-0">
                            {image ? (
                              <img
                                src={image}
                                alt={item.title || "Related news"}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400">
                                No image
                              </div>
                            )}
                          </div>
                          <div className="flex-1 space-y-1">
                            <h3 className="text-[13px] font-semibold text-nepal-black leading-snug line-clamp-2 group-hover:text-nepal-orange transition-colors">
                              {getCleanTitle(item.title)}
                            </h3>
                            {item.date && (
                              <p className="text-[11px] text-gray-500">
                                {new Date(item.date).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  }
                                )}
                              </p>
                            )}
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </article>
        
        {/* Social Share Bar - configurable placement */}
        <div className="fixed top-[calc(var(--header-height)+5.75rem)] left-2 z-50">
        <SocialShareBar title={getCleanTitle(post.title)} />
        </div>

      </main>

      {/* Spacer */}
      <div className="h-16 md:h-20 lg:h-24 bg-transparent"></div>
    </div>
  );
}
