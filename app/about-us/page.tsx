import { Newspaper, Globe, ShieldCheck } from "lucide-react";


export default function AboutUs(){
  return(

    <section className="pt-44 w-full bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-[1200px] mx-auto px-mobile-safe">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold tracking-widest text-nepal-orange uppercase">
            Who We Are
          </span>

          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-extrabold text-nepal-black leading-tight">
            The Voice of Nepal,
            <br className="hidden md:block" /> Told With Truth
          </h1>

          <div className="mx-auto mt-6 h-[4px] w-24 bg-nepal-orange rounded-full"></div>

          <p className="mt-8 max-w-3xl mx-auto text-gray-600 text-base md:text-lg">
            Nepal Voices is an independent digital news platform committed to
            honest journalism, factual reporting, and amplifying stories from
            every corner of the nation.
          </p>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Text */}
          <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
            <p>
              <strong className="text-nepal-black">Nepal Voices</strong> was
              founded with a simple belief — journalism should serve the people,
              not power. We report on politics, society, sports, economy,
              culture, and the environment with accuracy and accountability.
            </p>

            <p>
              Our growing network of journalists, contributors, and volunteers
              work across Nepal to deliver stories that matter — stories that
              inform, inspire, and create impact.
            </p>

            <p>
              In a fast-moving digital world, we prioritize truth over speed,
              credibility over clicks, and responsibility over influence.
            </p>
          </div>

          {/* Visual Card */}
          <div className="relative">
            <div className="absolute inset-0 bg-nepal-orange/10 rounded-3xl blur-3xl"></div>

            <div className="relative bg-white rounded-3xl p-10 shadow-xl border">
              <h3 className="text-2xl font-bold text-nepal-black mb-4">
                Our Mission
              </h3>
              <p className="text-gray-600 text-base md:text-lg">
                To build a trusted news ecosystem that reflects the diverse
                voices of Nepal while upholding the highest standards of
                journalism.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mt-24">
          <h2 className="text-center text-3xl md:text-4xl font-bold text-nepal-black mb-12">
            Our Core Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Card */}
            <div className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition">
              <ShieldCheck className="w-10 h-10 text-nepal-orange mb-4" />
              <h3 className="text-xl font-semibold text-nepal-black mb-2">
                Integrity
              </h3>
              <p className="text-gray-600">
                Every story is verified, fact-checked, and ethically produced.
              </p>
            </div>

            {/* Card */}
            <div className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition">
              <Newspaper className="w-10 h-10 text-nepal-orange mb-4" />
              <h3 className="text-xl font-semibold text-nepal-black mb-2">
                Independence
              </h3>
              <p className="text-gray-600">
                Free from political, corporate, or ideological influence.
              </p>
            </div>

            {/* Card */}
            <div className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition">
              <Globe className="w-10 h-10 text-nepal-orange mb-4" />
              <h3 className="text-xl font-semibold text-nepal-black mb-2">
                People First
              </h3>
              <p className="text-gray-600">
                Stories that reflect real lives, real voices, and real impact.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
