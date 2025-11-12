import { NextResponse } from "next/server";

const API_URL = process.env.API_URL || "https://news.nepalvoices.com/news/graphql";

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

interface PostsResponse {
  data: {
    posts: {
      edges: Array<{
        node: Post;
      }>;
    };
  };
}

export async function GET() {
  const query = `
    query GetPosts {
      posts(first: 10) {
        edges {
          node {
            id
            uri
            title
            slug
            status
            link
            date
            content
          }
        }
      }
    }
  `;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({ query }),
      next: { revalidate: 60 } // Cache for 60 seconds
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`GraphQL Error Response: ${errorText}`);
      return NextResponse.json(
        { error: "Failed to fetch posts" },
        { status: response.status },
      );
    }

    const json: PostsResponse = await response.json();

    if (!json.data || !json.data.posts) {
      console.error("Invalid response structure:", json);
      return NextResponse.json(
        { error: "Invalid response structure" },
        { status: 500 },
      );
    }

    const posts = json.data.posts.edges.map((edge) => edge.node);
    return NextResponse.json(posts);
  } catch (error) {
    console.error("Error fetching posts:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
