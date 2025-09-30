'use client';

import BookingForm from "./booking-form";
import { useStepNavigator } from "./step-navigation";

const BookingFormWrapper = () => {
    const { step, goToStep } = useStepNavigator();

    return <BookingForm step={step} goToStep={goToStep} />;
};

export default BookingFormWrapper;
