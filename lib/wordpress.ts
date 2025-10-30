const API_URL =
  process.env.API_URL || "https://news.nepalvoices.com/news/graphql";

export interface Post {
  id: string;
  uri: string;
  title: string | null;
  slug: string;
  status: string;
  link: string;
  date: string;
  content: string | null;
}

export interface PostsResponse {
  data: {
    posts: {
      edges: Array<{
        node: Post;
      }>;
    };
  };
}

export async function fetchPosts(first: number = 10): Promise<Post[]> {
  const query = `
    query GetPosts {
      posts(first: ${first}) {
        edges {
          node {
            id
            uri
            title(format: RAW)
            slug
            status
            link
            date
            content(format: RAW)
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
        Accept: "application/json",
      },
      body: JSON.stringify({ query }),
      next: {
        revalidate: 60,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`GraphQL Error Response: ${errorText}`);
      throw new Error(
        `Failed to fetch posts: ${response.status} ${response.statusText}`,
      );
    }

    const json: PostsResponse = await response.json();

    if (!json.data || !json.data.posts) {
      console.error("Invalid response structure:", json);
      return [];
    }

    return json.data.posts.edges.map((edge) => edge.node);
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}
