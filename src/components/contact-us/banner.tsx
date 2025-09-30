import Image from "next/image";

export default function ContactBanner() {
  return (
    <section className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[650px] rounded-xl overflow-hidden shadow-lg mt-2">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/image (19).png" // ✅ Replace with actual path or external URL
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
            Get in Touch
            <span className="font-light"> Schedule Your Photography Session Today</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base md:text-lg text-black/80 leading-relaxed">
            Ready to capture your moments? Contact us to book a professional photo shoot tailored to your needs. Fast, easy, and reliable — we’re just a message away!
          </p>
        </div>
      </div>

    </section>
  );
}
