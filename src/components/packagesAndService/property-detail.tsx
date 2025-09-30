import dynamic from 'next/dynamic';
import { StepProps } from "@/types/order-types";
import React from "react";

const LocationPicker = dynamic(() => import('./locationPicker'), {
    ssr: false, // ✅ this ensures client-only loading
});

const states = ["PA", "NY", "CA", "TX", "FL"];

export default function PropertyDetails({ formik }: StepProps) {
    const handlePlaceSelect = (fields: {
        address: string;
        city?: string;
        state?: string;
        zipCode?: string;
    }) => {
        formik.setFieldValue("address", fields.address);
        if (fields.city) formik.setFieldValue("city", fields.city);
        if (fields.state) formik.setFieldValue("state", fields.state);
        if (fields.zipCode) formik.setFieldValue("zipCode", fields.zipCode);
    };
    return (
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
                <LocationPicker onPlaceSelect={handlePlaceSelect} />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                    Square Feet <span className="text-red-500">*</span>
                </label>
                <input
                    type="number"
                    name="squareFeet"
                    value={formik.values.squareFeet || ""}
                    onChange={formik.handleChange}
                    className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#265A58] text-black placeholder-black"
                />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                    City <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    name="city"
                    value={formik.values.city || ""}
                    onChange={formik.handleChange}
                    className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#265A58] text-black placeholder-black"
                />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                    Bedrooms
                </label>
                <input
                    type="number"
                    name="bedrooms"
                    value={formik.values.bedrooms || ""}
                    onChange={formik.handleChange}
                    className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#265A58] text-black placeholder-black"
                />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                    State <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    name="state"
                    value={formik.values.state || ""}
                    onChange={formik.handleChange}
                    className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#265A58] text-black placeholder-black"
                />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                    Bathrooms
                </label>
                <input
                    type="number"
                    name="bathrooms"
                    value={formik.values.bathrooms || ""}
                    onChange={formik.handleChange}
                    className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#265A58] text-black placeholder-black"
                />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                    Zip Code <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    name="zipCode"
                    value={formik.values.zipCode || ""}
                    onChange={formik.handleChange}
                    className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#265A58] text-black placeholder-black"
                />
            </div>
        </div>
    );
}
