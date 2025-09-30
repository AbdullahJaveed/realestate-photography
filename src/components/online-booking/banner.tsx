import Image from "next/image";

export default function BookOnlineSection() {
    return (
        <section className="w-full px-0 pb-4 mx-auto">
            <div className="relative w-full min-h-[500px] sm:min-h-[600px] lg:min-h-[700px] rounded-xl overflow-hidden">
                {/* Background Image */}
                <Image
                    src="/image (16).png" // Replace with your actual image path
                    alt="Book Online"
                    fill
                    priority
                    className="object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 z-10" />

                {/* Text Content - left-center */}
                <div className="absolute inset-0 z-20 flex items-center justify-start px-6 sm:px-12">
                    <div className="max-w-lg text-black">
                        <h2 className="text-3xl sm:text-5xl font-bold">BOOK</h2>
                        <p className="italic text-2xl sm:text-3xl mt-1 mb-4">Online</p>
                        <p className="text-sm sm:text-base leading-relaxed text-black/90">
                            Schedule your real estate photo shoot in just a few clicks!
                            <br />
                            Our easy online booking system lets you choose your preferred service,
                            date, and time—no phone calls needed. Whether it’s virtual staging, HDR
                            photography, or a 3D floor plan, booking with CT1 is fast, simple, and
                            hassle-free.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
