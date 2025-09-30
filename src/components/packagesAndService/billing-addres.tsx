import { StepProps } from "@/types/order-types";

export default function BillingAddressForm({ formik }: StepProps) {
    const {
        squareFeet,
        bedrooms,
        bathrooms,
        serviceDate,
        selectedServices,
        address,
        city,
        state,
        zipCode
    } = formik.values;
    return (
        <div className="w-full text-black">
            <div className="bg-gray-100 border rounded p-4 mb-6">
                <h2 className="text-lg font-semibold mb-3">Project Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                    <div><strong>Property Address:</strong> {address}, {city}, {state}, {zipCode}</div>
                    <div><strong>Square Feet:</strong> {squareFeet}</div>
                    <div><strong>Bedrooms:</strong> {bedrooms}</div>
                    <div><strong>Bathrooms:</strong> {bathrooms}</div>
                    <div><strong>Service Date:</strong> {serviceDate}</div>
                    <div>
                        <strong>Selected Services:</strong>{" "}
                        {selectedServices?.length > 0
                            ? selectedServices.map((s) => s.label).join(", ")
                            : "None"}
                    </div>
                </div>
            </div>
            <h2 className="text-xl font-semibold mt-4 mb-2">Billing Address</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Address */}
                <label className="flex flex-col w-full">
                    <span className="text-sm font-medium">Address</span>
                    <input
                        name="billingAddress.address"
                        value={formik.values.billingAddress?.address || ""}
                        onChange={formik.handleChange}
                        placeholder="Street Address"
                        className="border rounded p-2 mt-1 text-black placeholder-black cursor-text"
                    />
                </label>

                {/* City */}
                <label className="flex flex-col w-full">
                    <span className="text-sm font-medium">City</span>
                    <input
                        name="billingAddress.city"
                        value={formik.values.billingAddress?.city || ""}
                        onChange={formik.handleChange}
                        placeholder="City"
                        className="border rounded p-2 mt-1 text-black placeholder-black cursor-text"
                    />
                </label>

                {/* State */}
                <label className="flex flex-col w-full">
                    <span className="text-sm font-medium">State</span>
                    <input
                        name="billingAddress.state"
                        value={formik.values.billingAddress?.state || ""}
                        onChange={formik.handleChange}
                        placeholder="State"
                        className="border rounded p-2 mt-1 text-black placeholder-black cursor-text"
                    />
                </label>

                {/* Zip Code */}
                <label className="flex flex-col w-full">
                    <span className="text-sm font-medium">Zip Code</span>
                    <input
                        name="billingAddress.zipCode"
                        value={formik.values.billingAddress?.zipCode || ""}
                        onChange={formik.handleChange}
                        placeholder="Zip Code"
                        className="border rounded p-2 mt-1 text-black placeholder-black cursor-text"
                    />
                </label>

            </div>
        </div>
    );
}
