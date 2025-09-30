import Image from "next/image";

export default function CompleteBookingBanner() {
    return (
        <section className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[650px] rounded-xl overflow-hidden shadow-lg ">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/image (18).png" // ✅ Replace with actual path or external URL
                    alt="Calendar"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/50" />
            </div>

            {/* Content */}
            {/* Content Block */}
            <div className="absolute inset-0 z-30 flex justify-start items-center px-4 sm:px-8 md:px-12 lg:px-20">
                <div className="text-black max-w-xl">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                        Complete<br />
                        <span className="font-light">Your Booking</span>
                    </h1>
                    <p className="mt-4 text-sm sm:text-base md:text-lg text-black/80 leading-relaxed">
                        Tell us a bit about yourself and confirm your service details. Once you're done, hit "Book Now" to secure your appointment!                    </p>
                </div>
            </div>

        </section>
    );
}
