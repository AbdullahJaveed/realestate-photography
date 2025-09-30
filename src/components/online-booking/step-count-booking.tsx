import { useCallback } from "react";
import Link from "next/link";
import { FormikProps } from "formik";
import { FormValues } from "@/types/booking-type";
import React from "react";
import BillingAddressForm from "../packagesAndService/billing-addres";
import toast from "react-hot-toast";
import OnlineBooking from "./booking-page";
import ClientDetail from "./fill-detail-page";
import SchedultePage from "./schedule-booking-page";

interface StepComponentBookingProps {
    step: number;
    formik: FormikProps<FormValues>;
    goToNextStep: () => void;
}

const StepComponentBooking = ({ step, formik }: StepComponentBookingProps) => {
    const steps = [
        { title: "Select Your Service", component: OnlineBooking },
        { title: "Schedule your Booking", component: SchedultePage },
        { title: "Enter Property Details", component: ClientDetail },
    ];

    const activeStep = step >= 1 && step <= steps.length ? step - 1 : 0;

    const handleBookNow = useCallback(async (): Promise<boolean> => {
        const { serviceDate, serviceTime } = formik.values;
        if (!serviceDate || !serviceTime) {
            toast.error("Please select both date and time.");
            return false;
        }

        const res = await fetch("/api/calendar/book", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                date: serviceDate,
                time: convertTo24Hour(serviceTime),
            }),
        });

        if (res.ok) {
            toast.success("Booking successful!");
            return true;
        } else {
            const data = await res.json().catch(() => null);
            toast.error(data?.message || "Booking failed. Slot may be taken.");
            return false;
        }
    }, [formik.values]);

    function convertTo24Hour(time12h: string) {
        const [time, modifier] = time12h.split(" ");
        let [hours, minutes] = time.split(":").map(Number);
        if (modifier === "PM" && hours < 12) hours += 12;
        if (modifier === "AM" && hours === 12) hours = 0;
        return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
    }

    return (
        <div className="w-full mx-auto px-0 py-4">
            {steps.map((s, index) => (
                <div key={index}>
                    {activeStep === index && (
                        <>
                            <div className="p-0">
                                {(() => {
                                    const goToNextStep = () => {
                                        window.history.pushState({}, "", `?step=${activeStep + 2}`);
                                    };

                                    const sharedProps: any = {
                                        formik,
                                        goToNextStep,
                                    };

                                    if (s.title === "Schedule your Booking") {
                                        sharedProps.onAutoBook = handleBookNow;
                                    }

                                    return React.createElement(s.component, sharedProps);
                                })()}
                            </div>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
};

export default StepComponentBooking;
