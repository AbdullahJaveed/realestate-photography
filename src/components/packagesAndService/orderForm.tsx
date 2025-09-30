'use client';

import { Formik, Form, FormikProps } from 'formik';
import * as Yup from 'yup';
import { FormValues } from '@/types/order-types';
import StepComponent from './stepcount-service';

const initialValues: FormValues = {
    name: '',
    email: '',
    phone: '',
    selectedServices: [],
    address: '',
    city: '',
    state: 'PA',
    zipCode: 0,
    squareFeet: '',
    bedrooms: '',
    bathrooms: '',
    serviceDate: '',
    serviceTime: '',
    occupancyStatus: '',
    accessMethod: '',
    clientNotes: '',
    additionalInformation: '',
    message: '',
    about: '',
    billingAddress: {
        address: '',
        city: '',
        state: '',
        zipCode: '',
    },
};

const validationSchema = Yup.object({
    name: Yup.string().required('Required'),
    email: Yup.string().email('Invalid email').required('Required'),
});

export default function OrderForm({ step }: { step: number }) {
    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={(values) => console.log('Submitted:', values)}
        >
            {(formik: FormikProps<FormValues>) => (
                <Form>
                    <StepComponent step={step} formik={formik} />
                </Form>
            )}
        </Formik>
    );
}
