import { FormikProps } from "formik";

export interface ServiceOption {
    label: string;
    price: number;
    value: string;
    desc?: string;
}

export interface FormValues {
    name: string;
    email: string;
    phone: string;
    selectedServices: ServiceOption[];
    address: string;
    city: string;
    state: string;
    zipCode: number;
    squareFeet: string;
    bedrooms: string;
    bathrooms: string;
    serviceDate: string,
    message: string,
    about: string,
    occupancyStatus: string,
    accessMethod: string,
    clientNotes: string,
    additionalInformation: string,
    serviceTime: string,
    billingAddress: {
        address: string;
        city: string;
        state: string;
        zipCode: string;
    };
}
export interface StepProps {
    formik: FormikProps<FormValues>;
}
