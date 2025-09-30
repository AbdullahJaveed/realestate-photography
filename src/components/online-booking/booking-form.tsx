'use client';

import { Formik, Form, FormikProps, FormikHelpers } from 'formik';
import * as Yup from 'yup';
import { FormValues } from '@/types/booking-type';
import StepComponentBooking from './step-count-booking';
import toast from 'react-hot-toast';
import { createBooking } from '@/api/booking';

interface BookingFormProps {
  step: number;
  goToStep: (nextStep: number) => void;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  selectedPackage: {
    image: '',
    price: 0,
    subtitle: '',
    title: '',
  },
  serviceTime: '',
  address: '',
  city: '',
  state: 0,
  street: 0,
  apt: '',
  serviceDate: '',
  message: '',
  clientNotes: '',
};

const validationSchema = Yup.object({
  name: Yup.string().required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
});

const handleSubmit = async (
  values: FormValues,
  { setSubmitting, resetForm }: FormikHelpers<FormValues>
) => {
  try {
    const response = await createBooking(values);

    if (response.status === 200) {
      toast.success('Booking submitted successfully!');
      resetForm();
    }
  } catch (error) {
    console.error('Submission error:', error);
    toast.error('Something went wrong. Please try again.');
  } finally {
    setSubmitting(false);
  }
};


export default function BookingForm({ step, goToStep }: BookingFormProps) {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {(formik: FormikProps<FormValues>) => (
        <StepComponentBooking
          step={step}
          formik={formik}
          goToNextStep={() => goToStep(step + 1)}
        />
      )}
    </Formik>
  );
}
