import BookOnlineSection from "@/components/online-booking/banner";
import BookingCardGrid from "@/components/online-booking/booking-card-grid";
import { FormikProps } from "formik";
import { FormValues } from "@/types/booking-type";

const OnlineBooking = ({
    formik,
    goToNextStep,
}: {
    formik: FormikProps<FormValues>;
    goToNextStep: () => void;
}) => {
    return (
        <div>
            <BookOnlineSection />
            <BookingCardGrid formik={formik} goToNextStep={goToNextStep} />
        </div>
    );
};

export default OnlineBooking;
