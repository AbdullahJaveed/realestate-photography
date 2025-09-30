import CompleteBookingBanner from "@/components/client-detail/banner";
// import ClientFormWrapper from "@/components/client-detail/client-form-wrapper";
import ClientDetailsForm from "../client-detail/client-detail-form";
import { FormValues } from "@/types/booking-type";
import { FormikProps } from "formik";

interface Props {
    formik: FormikProps<FormValues>;
    onAutoBook: () => Promise<boolean>;
    goToNextStep: () => void;
}

const ClientDetail = ({ formik, onAutoBook, goToNextStep }: Props) => {

    return (
        <div>
            <CompleteBookingBanner />
            <ClientDetailsForm
                formik={formik}
                onAutoBook={onAutoBook}
                goToNextStep={goToNextStep}
            />
        </div>
    );
};

export default ClientDetail;
