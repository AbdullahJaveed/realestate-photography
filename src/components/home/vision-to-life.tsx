import Image from "next/image";

const VisionSection = () => {
    return (
        <section className="w-full  sm:px-8 py-12">
            <div className="max-w-7xl mx-auto bg-[#F9FAFB] rounded-2xl overflow-hidden flex flex-col-reverse lg:grid lg:grid-cols-2 items-center gap-12 lg:gap-16 px-4 sm:px-6 lg:px-0 shadow-md">

                {/* Text Section */}
                <div className="w-full text-center lg:text-left flex flex-col justify-center lg:px-10 ">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 order-1 lg:order-none leading-snug">
                        Let’s bring your vision <br className="hidden sm:block" /> to life.
                    </h2>

                    {/* Mobile Image */}
                    <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-lg mb-6 lg:hidden order-2">
                        <Image
                            src="/visionlife.png"
                            alt="Interior Visualization"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4 order-3 lg:order-none">
                        For over a decade, we’ve delivered world-class real estate photography,
                        virtual staging, and 3D visualizations that help clients sell faster and
                        inspire buyers to dream bigger. From luxury interiors to large-scale
                        developments, our work communicates possibility.
                    </p>

                    <p className="text-sm sm:text-base text-gray-700 mb-8 order-4 lg:order-none">
                        Our core expertise: <span className="font-medium">Photography, Virtual Staging, VR Tours & Video</span>.
                    </p>

                    <button className="order-5 lg:order-none w-fit bg-gray-900 text-white text-sm sm:text-base font-semibold px-6 py-3 rounded-lg hover:bg-gray-700 transition inline-flex items-center gap-2 shadow-md mx-auto lg:ml-0">
                        Discover More
                        <span className="text-lg">→</span>
                    </button>
                </div>

                {/* Desktop Image */}
                <div className="hidden lg:block relative w-full aspect-[4/3] overflow-hidden shadow-xl rounded-xl">
                    <Image
                        src="/visionlife.png"
                        alt="Interior Visualization"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
            </div>
        </section>
    );
};

export default VisionSection;
