import Image from "next/image";

interface BookingCardProps {
    title: string;
    subtitle: string;
    tab: string;
    price: string;
    image: string;
    onSelect?: () => void;
}

export default function BookingCard({ title, subtitle, price, image, tab, onSelect }: BookingCardProps) {
    return (
        <div className="...">
            <div className="relative w-full h-56">
                <Image src={image} alt={title} fill className="object-cover" />
                <span className="absolute top-3 left-3 bg-white text-black text-sm font-semibold px-3 py-1 rounded shadow">
                    {price}
                </span>
            </div>
            <div className="p-4 flex flex-col flex-grow relative">
                <h3 className="font-semibold text-gray-900 text-sm sm:text-base line-clamp-2">
                    {title}
                </h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2 relative z-10">
                    {subtitle}
                </p>
                <div className="mt-auto">
                    <button
                        className="w-full bg-emerald-900 text-black text-sm font-semibold mt-4 py-2 rounded hover:bg-emerald-800 transition cursor-pointer"
                        onClick={onSelect}
                    >
                        Book Now
                    </button>
                </div>
            </div>
        </div>
    );
}
