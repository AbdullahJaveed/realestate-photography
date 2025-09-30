'use client'; // ✅ Client-side interactivity for Formik

import { FormikHelpers, FormikProps, useFormik } from 'formik';
import * as Yup from 'yup';
import { format } from 'date-fns';
import { FormValues } from '@/types/booking-type';
import { createBooking } from '@/api/booking';
import toast from 'react-hot-toast';
interface Props {
    formik: FormikProps<FormValues>;
    onAutoBook: () => Promise<boolean>;
    goToNextStep: () => void;
}
const ClientDetailsForm = ({ formik, onAutoBook, goToNextStep }: Props) => {
 
    return (
        <form onSubmit={formik.handleSubmit} className="w-full  mx-auto my-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Side: Form */}
                <div className="lg:col-span-2 bg-white p-4 border rounded shadow-sm">
                    <h2 className="text-lg font-semibold mb-1 text-black">Client Details</h2>
                    <p className="text-sm text-black mb-4">Tell us a bit about yourself</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input placeholder="Name" {...formik.getFieldProps('name')} className="border rounded px-3 py-2 text-sm text-black" />
                        <input placeholder="Email" {...formik.getFieldProps('email')} className="border rounded px-3 py-2 text-sm  text-black" />
                        <input placeholder="Phone Number *" {...formik.getFieldProps('phone')} className="border rounded px-3 py-2 text-sm text-black" />
                        <div></div>
                        <input placeholder="Street *" {...formik.getFieldProps('street')} className="border rounded px-3 py-2 text-sm text-black" />
                        <input placeholder="Apt. / Floor No. *" {...formik.getFieldProps('apt')} className="border rounded px-3 py-2 text-sm text-black" />
                        <input placeholder="City *" {...formik.getFieldProps('city')} className="border rounded px-3 py-2 text-sm text-black" />
                        <input placeholder="State *" {...formik.getFieldProps('state')} className="border rounded px-3 py-2 text-sm text-black" />
                    </div>

                    <textarea placeholder="Add Your Message" {...formik.getFieldProps('message')} className="w-full mt-4 border rounded px-3 py-2 text-sm text-black" />
                    <textarea placeholder="Client Notes" {...formik.getFieldProps('clientNotes')} className="w-full mt-2 border rounded px-3 py-2 text-sm text-black" />
                </div>

                {/* Right Side: Summary */}
                <div className="bg-white p-4 border rounded shadow-sm text-black text-sm flex flex-col justify-between">
                    <div>
                        <h4 className="text-md font-semibold mb-4">Service Details</h4>
                        <ul className="space-y-1">
                            {formik.values.selectedPackage?.title && (
                                <li>{formik.values.selectedPackage.title}</li>
                            )}

                            {formik.values.serviceDate && (
                                <li>
                                    {`${format(formik.values.serviceDate, 'PPP')} at ${formik.values.serviceDate}`}
                                </li>
                            )}

                            {formik.values.address && (
                                <li>{formik.values.address}</li>
                            )}

                            {formik.values.name && (
                                <li>{formik.values.name}</li>
                            )}

                            {formik.values.serviceTime && (
                                <li>{formik.values.serviceTime}</li>
                            )}

                            {(formik.values.selectedPackage?.price || formik.values.selectedPackage?.price === 0) && (
                                <>
                                    <li className="mt-2 font-semibold">Payment Details</li>
                                    <li className="flex justify-between mt-2 font-bold text-lg">
                                        <span>Total</span>
                                        <span>{formik.values.selectedPackage.price}</span>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>
                    <button
                        type="submit"
                        className="mt-6 w-full bg-[#EAEAEA] text-black py-2 rounded hover:bg-[#163c33] transition"
                    >
                        Book Now
                    </button>
                </div>
            </div>
        </form>
    );
};

export default ClientDetailsForm;
