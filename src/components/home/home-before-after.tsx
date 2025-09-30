import Image from "next/image";
import Link from "next/link";

type TabData = {
  label: string;
  before: string;
  after: string;
  service: string;
  price: string;
};

type Props = {
  current: TabData;
};

const tabs = [
  "virtual-staging",
  "day-to-dusk",
  "image-enhancement",
  "floor-plan",
  "virtual-renovation",
];

const VirtualStagingShowcase = ({ current }: Props) => {
  return (
    <section className="w-full px-4 sm:px-8 py-12 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Modern Tabs */}
        <div className="flex flex-wrap gap-3 justify-center  mb-10">
          {tabs.map((tab) => (
            <Link
              key={tab}
              href={`/?tab=${tab}`}
              scroll={false}
              className={`px-4 py-2 text-xs sm:text-sm rounded-full border transition-all ${
                tab === current.label.toLowerCase().replace(/\s/g, "-")
                  ? "bg-black text-white border-black shadow-md"
                  : "bg-white text-gray-500 border-gray-200 hover:border-gray-400 hover:text-black"
              }`}
            >
              {tab.replace(/-/g, " ").toUpperCase()}
            </Link>
          ))}
        </div>

        {/* Before/After Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Before */}
          <div className="relative rounded-2xl overflow-hidden shadow-md border border-gray-100">
            <Image
              src={current.before}
              alt="Before"
              width={800}
              height={500}
              className="w-full h-auto object-cover"
              priority
            />
            <span className="absolute top-3 left-3 bg-black/70 text-white text-xs sm:text-sm px-3 py-1 rounded-full">
              Before
            </span>
          </div>

          {/* After */}
          <div className="relative rounded-2xl overflow-hidden shadow-md border border-gray-100">
            <Image
              src={current.after}
              alt="After"
              width={800}
              height={500}
              className="w-full h-auto object-cover"
              priority
            />
            <span className="absolute top-3 left-3 bg-green-600 text-white text-xs sm:text-sm px-3 py-1 rounded-full">
              After
            </span>

            {/* Service + Price */}
            <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm px-4 py-3 flex items-center justify-between text-sm sm:text-base font-medium">
              <span className="text-gray-700">{current.service}</span>
              <span className="text-black font-semibold">{current.price}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VirtualStagingShowcase;
