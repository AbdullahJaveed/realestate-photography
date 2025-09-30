import Image from 'next/image';

const VisualizationShowcase = () => {
    return (
        <section className="w-full bg-[#F8F8F8] text-black px-6 sm:px-12 py-16 rounded-2xl">
            <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
                
                {/* Left Section - Text */}
                <div className="text-center lg:text-left">
                    <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight text-gray-900">
                        Transform Real Estate <br className="hidden sm:block" />
                        Into Stunning Visuals
                    </h2>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8 max-w-[540px] mx-auto lg:mx-0">
                        From professional photography to immersive virtual staging and 3D visualization, 
                        we help properties stand out. Our mission is simple: create visuals that don’t just 
                        show spaces—they inspire buyers, engage clients, and elevate your listings.
                    </p>
                    <button className="bg-gray-900 text-white text-sm sm:text-base font-semibold px-6 py-3 rounded-lg hover:bg-gray-700 transition inline-flex items-center gap-2 shadow-lg">
                        Get in Touch
                        <span className="text-lg">→</span>
                    </button>
                </div>

                {/* Right Section - Images */}
                <div className="relative flex justify-center lg:justify-end gap-6">
                    {/* Large Image */}
                    <div className="relative w-[260px] h-[340px] rounded-xl overflow-hidden shadow-lg group">
                        <Image
                            src="/daskvisback.png"
                            alt="Virtual Staging"
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-white text-lg font-semibold">Virtual Staging</span>
                        </div>
                    </div>

                    {/* Smaller Image */}
                    <div className="relative w-[200px] h-[260px] rounded-xl overflow-hidden shadow-xl mt-12 group">
                        <Image
                            src="/daskvisfront.png"
                            alt="Photography"
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-white text-lg font-semibold">Photography</span>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default VisualizationShowcase;
