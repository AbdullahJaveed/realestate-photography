import Image from "next/image";

const TrustPicturesSection = () => {
    return (
        <section className="w-full  px-6 sm:px-12 py-16">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 items-center gap-12 lg:gap-16">

                {/* Image */}
                <div className="relative w-full h-auto">
                    {/* Mobile */}
                    <div className="block lg:hidden rounded-2xl overflow-hidden shadow-lg">
                        <Image
                            src="/h822.png"
                            alt="Happy Clients"
                            width={600}
                            height={400}
                            className="w-full h-auto object-cover"
                            priority
                        />
                    </div>

                    {/* Desktop */}
                    <div className="hidden lg:block rounded-2xl overflow-hidden shadow-xl w-full aspect-[4/3]">
                        <Image
                            src="/h82.png"
                            alt="Luxury Interior"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>

                {/* Text */}
                <div className="text-center lg:text-left">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 leading-snug">
                        Pictures Build Trust <br className="hidden sm:inline-block" />
                        More Than Words Ever Could
                    </h2>
                    <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                        In real estate, first impressions matter. A single photo can define how buyers
                        feel about a property before they ever step inside. Our expert photography,
                        virtual staging, and image enhancements bring spaces to life—making them more
                        inviting, aspirational, and market-ready.
                    </p>
                    <button className="bg-gray-900 text-white text-sm sm:text-base font-semibold px-6 py-3 rounded-lg hover:bg-gray-700 transition inline-flex items-center gap-2 shadow-md mx-auto lg:mx-0">
                        Discover Our Work
                        <span className="text-lg">→</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default TrustPicturesSection;
