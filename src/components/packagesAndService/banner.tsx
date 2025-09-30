import Image from 'next/image';

const RealEstateBanner = () => {
    return (
        <section className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[650px] rounded-xl overflow-hidden shadow-lg ">
            {/* Background Image */}
            <Image
                src="https://firebasestorage.googleapis.com/v0/b/capture-this-one.firebasestorage.app/o/image%20(13).png?alt=media&token=c31aa0b5-c79f-414d-b952-60862c1f6181" // 🔁 Replace with your actual image path or Firebase URL
                alt="Real Estate Banner"
                fill
                className="object-cover z-0"
                priority
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/40 z-10" />

            {/* Diagonal Divider */}
            <div className="absolute inset-0 z-20 pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <polygon points="0,100 50,0 100,0" fill="rgba(255,255,255,0.1)" />
                </svg>
            </div>

            {/* Content Block */}
            <div className="absolute inset-0 z-30 flex items-center justify-start px-4 sm:px-8 md:px-12 lg:px-20">
                <div className="text-black max-w-xl">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                        Order Real Estate <br />
                        <span className="font-light">Photography</span>
                    </h1>
                    <p className="mt-4 text-sm sm:text-base md:text-lg text-black/80 leading-relaxed">
                        Schedule your real estate photo shoot in just a few clicks! Our easy online booking system
                        lets you choose your preferred service, date, and time — no phone calls needed. Whether it’s
                        virtual staging, HDR photography, or a 3D floor plan, booking with CT1 is fast, simple, and hassle-free.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default RealEstateBanner;
