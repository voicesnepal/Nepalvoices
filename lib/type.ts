import { Post } from "./wordpress";

export type Category = {
  nepali:string,
  english:string,
  slug:string
};

export  interface HomePagePosts {
  featured: Post[];
  trending: Post[];
  latest: Post[];
  politics:Post[];
  society:Post[];
  breaking:Post[];
}


export interface BreakingNewsType{
  title:string;
  slug:string;
}