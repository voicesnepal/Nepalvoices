"use client";

import { useEffect, useState } from "react";

interface Post {
  id: string;
  uri: string;
  title: string | null;
  slug: string;
  status: string;
  link: string;
  date: string;
  content: string | null;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        setLoading(true);
        const response = await fetch("/api/posts");

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data = await response.json();
        setPosts(data);
      } catch (err) {
        console.error("Error fetching posts:", err);
        setError("Failed to load posts. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <header className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
              Nepal Voices
            </h1>
            <p className="mt-3 text-lg text-zinc-600">
              Latest news and stories from Nepal
            </p>
          </header>
          <div className="text-center py-12">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
            <p className="mt-4 text-lg text-zinc-600">Loading posts...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <header className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
              Nepal Voices
            </h1>
            <p className="mt-3 text-lg text-zinc-600">
              Latest news and stories from Nepal
            </p>
          </header>
          <div className="text-center py-12">
            <p className="text-lg text-red-600">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
            Nepal Voices
          </h1>
          <p className="mt-3 text-lg text-zinc-600">
            Latest news and stories from Nepal
          </p>
        </header>

        <main>
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-zinc-600">
                No posts available at the moment.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="group relative flex flex-col rounded-lg border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:shadow-md"
                >
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-zinc-900 line-clamp-2 mb-3">
                      {post.title || post.slug}
                    </h2>

                    <time
                      dateTime={post.date}
                      className="text-sm text-zinc-500"
                    >
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>

                    {post.content && (
                      <div
                        className="mt-4 text-zinc-600 line-clamp-3 text-sm"
                        dangerouslySetInnerHTML={{
                          __html: post.content.substring(0, 200) + "...",
                        }}
                      />
                    )}
                  </div>

                  <div className="mt-4 pt-4 border-t border-zinc-200">
                    <a
                      href={"https://news.nepalvoices.com/news" + post.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                      Read more
                      <svg
                        className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>

        <footer className="mt-16 text-center text-sm text-zinc-500">
          <p>
            © {new Date().getFullYear()} Nepal Voices. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}f
