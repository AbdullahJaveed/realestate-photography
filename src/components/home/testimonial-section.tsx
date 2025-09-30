import Image from "next/image";
import { testimonials } from "../homedata/testimonial-data";
import TestimonialDots from "./testimonial-dots";

// Group testimonials in chunks
const chunkArray = <T,>(arr: T[], size: number): T[][] =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );

const TestimonialSection = () => {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-[#f0f0f0] py-16 px-4 sm:px-10 rounded-3xl">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8 mb-10">
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-snug">
              What Our Customers Say
            </h2>
            <p className="mt-2 text-gray-600 text-sm sm:text-base">
              Trusted by thousands of happy clients worldwide
            </p>
          </div>
          <div className="hidden sm:flex flex-col items-end text-sm sm:text-base text-gray-700">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-gray-900">10M+</span>
              <span>Happy People</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-2xl font-bold text-gray-900">4.9</span>
              <span>Average Rating</span>
              <span className="text-yellow-400 text-lg">★★★★★</span>
            </div>
          </div>
        </div>

        {/* === DESKTOP SLIDER === */}
        <div className="hidden sm:block overflow-hidden">
          <div className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar testimonial-desktop-scroll">
            {chunkArray(testimonials, 3).map((group, groupIndex) => (
              <div
                key={`desktop-${groupIndex}`}
                id={`page-${groupIndex}`}
                className="snap-start shrink-0 w-full flex justify-center gap-8 px-4"
              >
                {group.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white text-black rounded-xl p-8 w-full max-w-sm"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={48}
                        height={48}
                        className="rounded-full object-cover"
                      />
                      <div>
                        <p className="font-semibold text-[#1A1A1A]">{item.name}</p>
                        <p className="text-sm text-gray-500">{item.role}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700">{item.text}</p>
                    <p className="text-yellow-500 mt-3">★★★★★</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>


        {/* === MOBILE SLIDER === */}
        <div className="block sm:hidden overflow-hidden">
          <div className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar">
            {chunkArray(testimonials, 1).map((group, groupIndex) => (
              <div
                key={`mobile-${groupIndex}`}
                id={`page-${groupIndex}`}
                className="snap-start shrink-0 w-full flex justify-center"
              >
                {group.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white/90 backdrop-blur-md rounded-2xl p-8 w-full max-w-sm relative border border-gray-100"
                  >
                    <span className="absolute top-4 right-6 text-5xl text-gray-200">
                      “
                    </span>
                    <div className="flex items-center gap-4 mb-6">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={56}
                        height={56}
                        className="rounded-full object-cover border-2 border-white"
                      />
                      <div>
                        <p className="font-semibold text-gray-900">
                          {item.name}
                        </p>
                        <p className="text-sm text-gray-500">{item.role}</p>
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {item.text}
                    </p>
                    <div className="flex mt-4 text-yellow-400 text-base">
                      ★★★★★
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* === DOT NAVIGATION === */}
        <div className="mt-8">
          <TestimonialDots totalPages={chunkArray(testimonials, 3).length} />
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
