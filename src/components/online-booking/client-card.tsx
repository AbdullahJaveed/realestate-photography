// "use client";
// import { useState, useEffect } from "react";
// import BookingCard from "./booking-card";
// import { FormValues } from "@/types/booking-type";
// import { FormikProps } from "formik";

// interface Props {
//     data: {
//         title: string;
//         subtitle: string;
//         tab: string;
//         price: string;
//         image: string;
//     }[];
//     formik: FormikProps<FormValues>;
//     goToNextStep: () => void;
// }

// export default function ClientCardBatch({ data, formik, goToNextStep }: Props) {
//     const [visibleCount, setVisibleCount] = useState(4);
//     const [isMobile, setIsMobile] = useState(false);

//     useEffect(() => {
//         const check = () => setIsMobile(window.innerWidth < 640);
//         check();
//         window.addEventListener("resize", check);
//         return () => window.removeEventListener("resize", check);
//     }, []);

//     const visibleCards = isMobile ? data.slice(0, visibleCount) : data;

//     return (
//         <>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
//                 {visibleCards.map((item, i) => (
//                     <BookingCard
//                         key={i}
//                         {...item}
//                         onSelect={() => {
//                             formik.setFieldValue("selectedPackage", item);
//                             goToNextStep();
//                         }}
//                     />
//                 ))}
//             </div>

//             {isMobile && visibleCount < data.length && (
//                 <div className="text-center mt-6">
//                     <button
//                         onClick={() => setVisibleCount((prev) => prev + 4)}
//                         className="bg-emerald-900 text-black px-6 py-2 rounded hover:bg-emerald-800 transition"
//                     >
//                         Load More
//                     </button>
//                 </div>
//             )}
//         </>
//     );
// }
"use client";
import { useState, useEffect, useMemo } from "react";
import BookingCard from "./booking-card";
import { FormValues } from "@/types/booking-type";
import { FormikProps } from "formik";

interface Props {
    data: {
        title: string;
        subtitle: string;
        tab: string;
        price: string;
        image: string;
    }[];
    formik: FormikProps<FormValues>;
    goToNextStep: () => void;
}

export default function ClientCardBatch({ data, formik, goToNextStep }: Props) {
    const [visibleCount, setVisibleCount] = useState(4);
    const [isMobile, setIsMobile] = useState(false);
    const [activeTab, setActiveTab] = useState("All");

    // ✅ Get unique tab types (besides All)
    const tabs = useMemo(() => {
        const uniqueTabs = Array.from(new Set(data.map(item => item.tab)));
        return ["All", ...uniqueTabs];
    }, [data]);

    // ✅ Filter data based on selected tab
    const filteredData = useMemo(() => {
        return activeTab === "All" ? data : data.filter(item => item.tab === activeTab);
    }, [data, activeTab]);

    const visibleCards = isMobile ? filteredData.slice(0, visibleCount) : filteredData;

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 640);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    useEffect(() => {
        setVisibleCount(4); // Reset count when switching tabs
    }, [activeTab]);

    return (
        <>
            <div className="flex flex-wrap gap-2 mb-4">
                {tabs.map((tab, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 rounded-full border transition cursor-pointer ${activeTab === tab
                                ? "bg-emerald-900 text-black border-emerald-900"
                                : "bg-white text-gray-800 border-gray-300 hover:bg-gray-100"
                            }`}
                    >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                {visibleCards.map((item, i) => (
                    <BookingCard
                        key={i}
                        {...item}
                        onSelect={() => {
                            formik.setFieldValue("selectedPackage", item);
                            goToNextStep();
                        }}
                    />
                ))}
            </div>
            {isMobile && visibleCount < filteredData.length && (
                <div className="text-center mt-6">
                    <button
                        onClick={() => setVisibleCount(prev => prev + 4)}
                        className="bg-emerald-900 text-black px-6 py-2 rounded hover:bg-emerald-800 transition"
                    >
                        Load More
                    </button>
                </div>
            )}
        </>
    );
}
