import { StepProps } from "@/types/order-types";
import { ServiceOption } from '@/types/order-types';
import Image from "next/image";
import { services } from "../orderData/photo-section";

const PhotosSelection = ({ formik }: StepProps) => {
    const { values, setFieldValue } = formik;

    const handleCheckbox = (option: ServiceOption, checked: boolean) => {
        const selected = values.selectedServices || [];

        const updated = checked
            ? [...selected, option]
            : selected.filter((item) => item.value !== option.value);

        setFieldValue('selectedServices', updated);
    };

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
                <div key={index} className="border rounded-lg overflow-hidden shadow-sm bg-white flex flex-col">
                    <div className="relative w-full aspect-[3/2]">
                        <Image
                            src={service.image}
                            alt={service.category}
                            fill
                            className="object-contain"
                        />
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                        <h3 className="text-lg font-semibold mb-1 text-black">{service.category}</h3>
                        <p className="text-sm text-gray-500 mb-4">{service.category} Examples</p>

                        <div className="space-y-3">
                            {service.options.map((option: ServiceOption) => {
                                const isChecked = values.selectedServices.some(
                                    (item) => item.value === option.value
                                );

                                return (
                                    <label
                                        key={option.value}
                                        className="flex flex-col gap-1 cursor-pointer text-black"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="checkbox"
                                                    checked={isChecked}
                                                    onChange={(e) => handleCheckbox(option, e.target.checked)}
                                                    className="mt-0.5"
                                                />
                                                <span className="text-sm font-medium">{option.label}</span>
                                            </div>

                                            <span className="text-sm font-semibold">${option.price.toFixed(2)}</span>
                                        </div>
                                        {option.desc && (
                                            <span className="text-xs text-gray-500 ml-6">{option.desc}</span>
                                        )}
                                    </label>
                                );
                            })}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default PhotosSelection;

