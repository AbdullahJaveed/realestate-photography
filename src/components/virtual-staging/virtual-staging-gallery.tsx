import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const galleryData = {
  "Virtual Staging": {
    gallery: ["/h61.png", "/h61.png", "/h61.png"],
    beforeAfter: [
      { before: "/before1.jpg", after: "/after1.jpg" },
      { before: "/before2.jpg", after: "/after2.jpg" },
    ],
  },
  "Day to Dusk": {
    gallery: ["/h62.png", "/h61.png"],
    beforeAfter: [{ before: "/before1.jpg", after: "/after1.jpg" }],
  },
  "Twilight Edits": {
    gallery: ["/h61.png", "/h62.png"],
    beforeAfter: [],
  },
} as const;

type TabKey = keyof typeof galleryData;
type ParamKey = TabKey | "All";
type BeforeAfterPair = { before: string; after: string };

interface GalleryPageProps {
  searchParams?: { tab?: string };
}

export default function GalleryPage({ searchParams = {} }: GalleryPageProps) {
  const tabRaw = searchParams.tab ?? "All";

  // ✅ Fix: convert '+' to space before decoding
  const tabParam = decodeURIComponent(tabRaw.replace(/\+/g, " "));

  const allTabs: ParamKey[] = ["All", ...Object.keys(galleryData)] as ParamKey[];

  const isValidTab = allTabs.includes(tabParam as ParamKey);
  if (!isValidTab) return notFound();

  const activeTab = tabParam as ParamKey;

  const combinedGallery: string[] =
    activeTab === "All"
      ? Object.values(galleryData).flatMap((g) => [...g.gallery])
      : [...galleryData[activeTab].gallery];

  const combinedBeforeAfter: BeforeAfterPair[] =
    activeTab === "All"
      ? Object.values(galleryData).flatMap((g) =>
        g.beforeAfter.map((item) => ({ ...item }))
      )
      : galleryData[activeTab].beforeAfter.map((item) => ({ ...item }));

  return (
    <section className="w-full py-10  mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Our Gallery</h2>
          <p className="text-sm text-gray-500 mt-1">
            Explore our best works based on the selected category.
          </p>
        </div>

        {/* Tab Selector using Link */}
        <div className="flex gap-2 flex-wrap mt-4 sm:mt-0">
          {allTabs.map((tab) => (
            <Link
              key={tab}
              href={`?tab=${encodeURIComponent(tab)}`}
              scroll={false}
              className={`px-4 py-1 text-sm border rounded-full cursor-pointer transition ${tab === activeTab
                ? "bg-black text-black"
                : "bg-white text-black hover:bg-gray-100"
                }`}
            >
              {tab}
            </Link>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 mb-8">
        {combinedGallery.map((src, index) => (
          <div
            key={index}
            className="mb-4 break-inside-avoid overflow-hidden rounded-xl shadow-sm"
          >
            <Image
              src={src}
              alt={`Gallery ${index + 1}`}
              width={800}
              height={0}
              className="w-full h-auto object-cover"
              sizes="100vw"
              loading="lazy"
            />
          </div>
        ))}
      </div>
      {/* Before/After Section */}
      {combinedBeforeAfter.map((pair, i) => (
        <div key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="relative w-full h-[300px] sm:h-[350px] lg:h-[400px] overflow-hidden rounded-xl shadow-sm">
            <Image
              src={pair.before}
              alt={`Before ${i + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
            <h2 className="absolute top-3 left-3 text-black text-xl font-semibold bg-black/50 px-3 py-1 rounded">
              Before
            </h2>
          </div>
          <div className="relative w-full h-[300px] sm:h-[350px] lg:h-[400px] overflow-hidden rounded-xl shadow-sm">
            <Image
              src={pair.after}
              alt={`After ${i + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
            <h2 className="absolute top-3 left-3 text-black text-xl font-semibold bg-black/50 px-3 py-1 rounded">
              After
            </h2>
          </div>
        </div>
      ))}
    </section>
  );
}
