import { fetchHomePagePosts } from "@/lib/wordpress"
import {
  getCleanContent,
  getCleanTitle,
  getPostUrl,
  mapWpPost,
} from "../page"
import ImageSlider from "../components/ImageSlider"

export default async function TechnologyPage() {
  const { technology } = await fetchHomePagePosts()
  const posts = technology.map(mapWpPost)

  return (
    <section className="pt-24  w-full">
      <div className="w-full max-w-[1920px] mx-auto px-mobile-safe">

        {/* Section title */}
        <div className="flex items-center mb-6 md:mb-8 border-b-4 border-nepal-orange pb-3 md:pb-4">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-nepal-black">
            Technology
          </h2>
        </div>

        <div className="h-4 md:h-6" />

        {/* FLEX GRID: professional cards */}
        <div className="md:flex md:flex-wrap 2xl:grid grid-cols-5 justify-start gap-6 md:gap-8 lg:gap-10">

          {posts.length > 0 ?posts.map((post) => (
            <a
              key={post.id}
              href={getPostUrl(post)}
              className="
                group cursor-pointer bg-white
                rounded-xl md:rounded-2xl
                shadow-sm md:shadow-md
                hover:shadow-lg
                transition-all duration-200
                flex flex-col
                flex-1
                min-w-[280px] md:min-w-[300px] lg:min-w-[320px]
                max-w-[100%]
                p-6 md:p-7 lg:p-8
              "
            >
              {/* IMAGE SLIDER */}
              <div className="relative w-full aspect-[16/9] bg-gray-100 overflow-hidden rounded-lg">
                <ImageSlider
                  images={post.images}
                  title={post.title ?? "News image"}
                />
              </div>

              {/* CONTENT */}
              <div className="flex-1 flex flex-col mt-4">
                <h3 className="font-bold text-base md:text-lg leading-snug line-clamp-2 mb-2
                  group-hover:bg-linear-to-r group-hover:from-[#CC0001] group-hover:to-[#004AAD]
                  group-hover:text-transparent group-hover:bg-clip-text">
                  {getCleanTitle(post.title)}
                </h3>

                <p className="text-gray-600 text-sm md:text-base leading-relaxed line-clamp-4 flex-1">
                  {getCleanContent(post.content, 150)}
                </p>
              </div>
            </a>
          )) : (
            <div className=" w-full text-2xl md:text-3xl text-center text-gray-600 flex items-center justify-center h-[50vh]">
              No Content Available For Now
            </div>
          )}

        </div>
      </div>
    </section>
  )
}
