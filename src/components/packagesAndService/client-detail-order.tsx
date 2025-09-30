import { StepProps } from "@/types/order-types";

export default function ClientDetailsForm({ formik }: StepProps) {
    return (
        <div className="w-full mx-auto px-4 py-6 text-black">
            <div className="text-black">
                <h2 className="text-xl font-semibold mt-4">Client Details</h2>
                <div className="flex flex-col md:flex-row gap-4">
                    <label className="flex flex-col w-full">
                        <span className="text-sm font-medium">Name</span>
                        <input
                            name="name"
                            value={formik.values.name || ""}
                            onChange={formik.handleChange}
                            placeholder="Enter your name"
                            className="border rounded p-2 mt-1 text-black placeholder-black cursor-text"
                        />
                    </label>
                    <label className="flex flex-col w-full">
                        <span className="text-sm font-medium">Email</span>
                        <input
                            type="email"
                            name="email"
                            value={formik.values.email || ""}
                            onChange={formik.handleChange}
                            placeholder="Enter your email"
                            className="border rounded p-2 mt-1 text-black placeholder-black cursor-text"
                        />
                    </label>
                    <label className="flex flex-col w-full">
                        <span className="text-sm font-medium">Contact Number</span>
                        <input
                            name="phone"
                            value={formik.values.phone || ""}
                            onChange={formik.handleChange}
                            placeholder="Enter your phone"
                            className="border rounded p-2 mt-1 text-black placeholder-black cursor-text"
                        />
                    </label>
                </div>
            </div>
            <div className="text-black">
                <h2 className="text-xl font-semibold mt-4">Property Details</h2>
                <div className="flex flex-col md:flex-row gap-4">
                    <label className="flex flex-col w-full">
                        <span className="text-sm font-medium">How will we access the property?</span>
                        <select
                            name="accessMethod"
                            value={formik.values.accessMethod || ""}
                            onChange={formik.handleChange}
                            className="border rounded py-3 px-2 mt-1 text-black placeholder-black cursor-pointer bg-white text-base"
                        >
                            <option value="" disabled>Select an option</option>
                            <option value="lockbox">Lockbox</option>
                            <option value="agent-meet">Agent will meet you</option>
                            <option value="owner-meet">Owner/Tenant will meet you</option>
                        </select>
                    </label>
                    <label className="flex flex-col w-full">
                        <span className="text-sm font-medium">Is this property Vacant or Occupied?</span>
                        <select
                            name="occupancyStatus"
                            value={formik.values.occupancyStatus || ""}
                            onChange={formik.handleChange}
                            className="border rounded py-3 px-2 mt-1 text-black placeholder-black cursor-pointer bg-white text-base"
                        >
                            <option value="" disabled>Select status</option>
                            <option value="vacant-anytime">Vacant - Shoot anytime on this date</option>
                            <option value="vacant-scheduled-time">Vacant - Shoot at scheduled time</option>
                            <option value="occupied">Occupied</option>
                        </select>
                    </label>
                    <label className="flex flex-col w-full">
                        <span className="text-sm font-medium">Please provide the shoot date contact number.</span>
                        <input
                            name="phone"
                            value={formik.values.phone || ""}
                            onChange={formik.handleChange}
                            placeholder="Enter your phone"
                            className="border rounded p-2 mt-1 text-black placeholder-black cursor-text"
                        />
                    </label>

                </div>
            </div>
            <div className="text-black">
                <h2 className="text-xl font-semibold mt-4">Additional Information</h2>
                <div className="flex flex-col md:flex-row gap-4">
                    <label className="flex flex-col w-full">
                        <span className="text-sm font-medium">Please enter anything else we may need to know.</span>
                        <textarea
                            name="additionalInformation"
                            value={formik.values.additionalInformation || ""}
                            onChange={formik.handleChange}
                            placeholder="Additional Information"
                            className="border rounded p-2 mt-1 text-black placeholder-black cursor-text capitalize resize-none h-28"
                        />
                    </label>
                </div>
            </div>
        </div>
    );
}
