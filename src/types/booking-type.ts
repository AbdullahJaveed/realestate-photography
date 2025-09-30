import { FormikProps } from "formik";

export interface BookingOption {
    image: string;
    price: number;
    subtitle: string;
    title?: string;
}

export interface FormValues {
    name: string;
    email: string;
    phone: string;
    selectedPackage: {
        image: string;
        price: number;
        subtitle: string;
        title?: string;
    };
    address: string;
    city: string;
    state: number;
    street: number;
    apt: string;
    serviceTime: string;
    serviceDate: string,
    message: string,
    clientNotes: string,
}
export interface StepProps {
    formik: FormikProps<FormValues>;
}
