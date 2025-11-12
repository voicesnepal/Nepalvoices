import { NextResponse } from "next/server";

const API_URL = process.env.API_URL || "https://news.nepalvoices.com/news/graphql";

interface FeaturedImageNode {
  sourceUrl: string;
  altText: string;
}

interface Post {
  id: string;
  uri: string;
  title: string | null;
  slug: string;
  status: string;
  link: string;
  date: string;
  content: string | null;
  excerpt?: string | null;
  featuredImage?: {
    node: FeaturedImageNode;
  } | null;
}

interface PostsResponse {
  data?: {
    posts?: {
      edges: Array<{
        node: Post;
      }>;
    };
  };
  errors?: Array<{
    message: string;
  }>;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');
  const perPage = parseInt(searchParams.get('per_page') || '12');

  const query = `
    query GetPosts($first: Int!, $after: String) {
      posts(first: $first, after: $after, where: {orderby: {field: DATE, order: DESC}}) {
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
            excerpt
            featuredImage {
              node {
                sourceUrl
                altText
              }
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `;

  const variables = {
    first: perPage,
    after: null
  };

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({ 
        query,
        variables 
      }),
      next: { revalidate: 60 }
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

    if (json.errors && json.errors.length > 0) {
      console.error("GraphQL Errors:", json.errors);
      return NextResponse.json(
        { error: "GraphQL query failed", details: json.errors },
        { status: 500 },
      );
    }

    if (!json.data?.posts?.edges) {
      console.error("Invalid response structure:", json);
      return NextResponse.json(
        { error: "Invalid response structure" },
        { status: 500 },
      );
    }

    // Transform the posts to include the image URL directly
    const posts = json.data.posts.edges.map((edge) => ({
      id: edge.node.id,
      uri: edge.node.uri,
      title: edge.node.title,
      slug: edge.node.slug,
      status: edge.node.status,
      link: edge.node.link,
      date: edge.node.date,
      content: edge.node.content,
      excerpt: edge.node.excerpt || null,
      featuredImage: edge.node.featuredImage?.node?.sourceUrl || null
    }));

    console.log(`Transformed ${posts.length} posts with images:`, posts.map(p => ({
      title: p.title,
      hasImage: !!p.featuredImage,
      imageUrl: p.featuredImage
    })));

    return NextResponse.json(posts);

  } catch (error) {
    console.error("Error fetching posts:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
