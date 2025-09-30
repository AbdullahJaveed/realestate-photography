import Image from "next/image";
import { teamMembers } from "../homedata/team-section-data";

const TeamSection = () => {
  return (
    <section className="w-full px-4 sm:px-8 py-16 bg-gradient-to-b from-white to-gray-50 text-center">
      <h2 className="text-xl sm:text-3xl font-bold mb-2 text-gray-900">
        Meet Our Team of Experts
      </h2>
      <p className="text-gray-600 mb-12 text-sm sm:text-base">
        The creative minds who bring your vision to life
      </p>

      {/* Mobile: Horizontal Scroll */}
      <div className="sm:hidden flex overflow-x-auto gap-4 pb-4 -mx-4 px-4">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="min-w-[220px] flex-shrink-0 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="relative w-full h-[260px] rounded-t-xl overflow-hidden">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="py-3">
              <h3 className="text-base font-semibold text-gray-900">
                {member.name}
              </h3>
              <p className="text-sm text-gray-500">{member.role}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop: Grid View */}
      <div className="hidden sm:grid grid-cols-2 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-all"
          >
            <div className="relative w-full h-[300px] overflow-hidden">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <p className="text-white text-sm px-4">
                  {member.role}
                </p>
              </div>
            </div>
            <div className="py-4 text-center">
              <h3 className="text-lg font-semibold text-gray-900">
                {member.name}
              </h3>
              <p className="text-sm text-gray-500">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
