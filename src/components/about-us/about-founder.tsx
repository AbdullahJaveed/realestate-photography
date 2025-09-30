// app/team/ari-waks/page.tsx
import Image from "next/image";

export default function AboutFounder() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 text-black">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold">ARI WAKS</h1>
        <h2 className="text-xl italic text-[#EAEAEA]">
          CREATIVE DIRECTOR | FOUNDER
        </h2>
      </div>

      {/* Layout */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Image */}
        <div className="w-full lg:w-1/3 flex justify-center">
          <div className="rounded-lg overflow-hidden w-[250px] h-[300px] relative">
            <Image
              src="/image 18.png" // replace with actual image path (public folder)
              alt="Ari Waks"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        </div>

        {/* Details */}
        <div className="w-full lg:w-2/3 space-y-6">
          <div>
            <h3 className="font-bold uppercase text-sm mb-1">Short</h3>
            <p className="text-sm">
              Husband. Father. <br />
              Passionate, professional, Architectural team leader living in
              Philadelphia, PA.
              <br />
              Enlivening every environment with more than 30 3D renderings for
              Zoning/NCO presentations, effective pre-construction marketing,
              and interior design consultancy. Specializing in
              Single/Multi-residential, Commercial, Hospitality, and Education
              sectors.
            </p>
          </div>
          <div>
            <h3 className="font-bold uppercase text-sm mb-1">Education</h3>
            <p className="text-sm">NYC</p>
          </div>
          <div>
            <h3 className="font-bold uppercase text-sm mb-1">Skills</h3>
            <p className="text-sm">
              Advanced Photography, 3D Visuals / Renders, Chaos Corona,
              Photoshop
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
