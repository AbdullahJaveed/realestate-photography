import Image from "next/image";

export default function VirtualStagingHero() {
    return (
        <section className="relative w-full overflow-visible pb-2 sm:pb-15 ">
            {/* Image Wrapper with height + relative positioning */}
            <div className="relative w-full min-h-[600px] sm:min-h-[700px] lg:min-h-[800px] rounded-xl overflow-hidden">
                <Image
                    src="https://firebasestorage.googleapis.com/v0/b/capture-this-one.firebasestorage.app/o/image%20(14).png?alt=media&token=aeaa1f0b-cdbf-44e0-93bf-392db5986e71"
                    alt="Virtual Staging"
                    fill
                    className="object-cover z-0"
                    priority
                />
                <div className="absolute inset-0 bg-black/40 z-10 rounded-xl" />

                {/* Text */}
                <div className="absolute inset-0 flex items-start sm:items-center justify-start px-6 sm:px-12 z-20">
                    <div className="max-w-xl text-black pt-10 sm:pt-0">
                        <h1 className="text-4xl sm:text-5xl font-extrabold uppercase">
                            VIRTUAL <br />
                            <span className="italic font-light text-[#E9D985]">Staging</span>
                        </h1>
                        <p className="mt-4 text-sm sm:text-base text-black/90 leading-relaxed">
                            Bring your listings to life with high-quality virtual staging. Showcase furnished,
                            styled interiors that captivate buyers and boost your property's appeal — without the
                            cost or hassle of physical staging.
                        </p>
                    </div>
                </div>
            </div>
            {/* Floating Card - Desktop (Floating) */}
            <div className="hidden sm:block absolute left-1/2 -bottom-4 transform -translate-x-1/2 w-[90%] sm:w-[80%] lg:w-[70%] bg-white rounded-xl px-6 py-6 shadow-lg z-[99] text-center">
                <h3 className="text-lg sm:text-xl font-bold text-black">
                    No project is too big. <br className="block sm:hidden" />
                    No detail is too small.
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Hyperrealistic modeling and rendering in 3DS Max w/ vray Corona
                </p>

                <div className="flex items-center justify-center gap-6 flex-wrap mt-4">
                    <Image
                        src="https://firebasestorage.googleapis.com/v0/b/capture-this-one.firebasestorage.app/o/image%205.png?alt=media&token=10d4c2fd-cb77-46ac-9349-53dbadf5550e"
                        alt="V-Ray"
                        width={35}
                        height={35}
                    />
                    <span className="text-sm font-semibold text-black">3ds Max</span>
                    <Image
                        src="https://firebasestorage.googleapis.com/v0/b/capture-this-one.firebasestorage.app/o/image%208.png?alt=media&token=7ce10558-478d-4bc8-85f1-678a65d57d84"
                        alt="Corona Renderer"
                        width={35}
                        height={35}
                    />
                </div>
            </div>

            {/* Normal Card - Mobile (Non-floating) */}
            <div className="block sm:hidden mt-6 w-full px-0">
                <div className="bg-white rounded-xl px-6 py-6  text-center">
                    <h3 className="text-lg font-bold text-black">
                        No project is too big. <br />
                        No detail is too small.
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                        Hyperrealistic modeling and rendering in 3DS Max w/ vray Corona
                    </p>

                    <div className="flex items-center justify-center gap-6 flex-wrap mt-4">
                        <Image
                            src="https://firebasestorage.googleapis.com/v0/b/capture-this-one.firebasestorage.app/o/image%205.png?alt=media&token=10d4c2fd-cb77-46ac-9349-53dbadf5550e"
                            alt="V-Ray"
                            width={30}
                            height={30}
                        />
                        <span className="text-sm font-semibold text-black">3ds Max</span>
                        <Image
                            src="https://firebasestorage.googleapis.com/v0/b/capture-this-one.firebasestorage.app/o/image%208.png?alt=media&token=7ce10558-478d-4bc8-85f1-678a65d57d84"
                            alt="Corona Renderer"
                            width={30}
                            height={30}
                        />
                    </div>
                </div>
            </div>

        </section>
    );
}
