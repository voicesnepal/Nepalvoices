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
  economy:Post[];
  technology:Post[];
  arts:Post[];
  sports:Post[];
  world:Post[];
  podcast:Post[];
}


export interface BreakingNewsType{
  title:string;
  slug:string;
}

export type CardType = {
  title:string,
  content:string,
  images:string[]
}