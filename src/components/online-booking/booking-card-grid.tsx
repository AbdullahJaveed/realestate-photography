import { FormValues } from "@/types/booking-type";
import ClientCardBatch from "./client-card";
import { FormikProps } from "formik";

const bookingData = [
  {
    title: "0 - 999 Sqft HDR Photography",
    subtitle: "Includes 25+ images",
    tab: "photo packages",
    price: "$100",
    image: "/image 14.png",
  },
  {
    title: "1000 - 1999 Sqft Photos+Virtual Staging",
    subtitle: "Includes 25+ images and 5 staged",
    tab: "photos only",
    price: "$150",
    image: "/image 14.png",
  },
  {
    title: "0 - 999 Sqft HDR Photography",
    subtitle: "Includes 25+ images",
    tab: "other services",
    price: "$100",
    image: "/image 14.png",
  },
  {
    title: "1000 - 1999 Sqft Photos+Virtual Staging",
    subtitle: "Includes 25+ images and 5 staged",
    tab: "photo packages",
    price: "$150",
    image: "/image 14.png",
  },
  {
    title: "0 - 999 Sqft HDR Photography",
    subtitle: "Includes 25+ images",
    tab: "other services",
    price: "$100",
    image: "/image 14.png",
  },
  {
    title: "1000 - 1999 Sqft Photos+Virtual Staging",
    tab: "photos only",
    subtitle: "Includes 25+ images and 5 staged",
    price: "$150",
    image: "/image 14.png",
  },
  {
    title: "0 - 999 Sqft HDR Photography",
    tab: "photo packages",
    subtitle: "Includes 25+ images",
    price: "$100",
    image: "/image 14.png",
  },
  {
    title: "1000 - 1999 Sqft Photos+Virtual Staging",
    tab: "photos only",
    subtitle: "Includes 25+ images and 5 staged",
    price: "$150",
    image: "/image 14.png",
  },
  {
    title: "0 - 999 Sqft HDR Photography",
    subtitle: "Includes 25+ images",
    tab: "other services",
    price: "$100",
    image: "/image 14.png",
  },
  {
    title: "1000 - 1999 Sqft Photos+Virtual Staging",
    tab: "other services",
    subtitle: "Includes 25+ images and 5 staged ",
    price: "$150",
    image: "/image 14.png",
  },
  {
    title: "0 - 999 Sqft HDR Photography",
    subtitle: "Includes 25+ images",
    tab: "photos only",
    price: "$100",
    image: "/image 14.png",
  },
  {
    title: "1000 - 1999 Sqft Photos+Virtual Staging",
    subtitle: "Includes 25+ images and 5 staged Includes 25+ images and 5 stagedIncludes 25+ images and 5 stagedIncludes 25+ images and 5 staged",
    tab: "photo packages",
    price: "$150",
    image: "/image 14.png",
  },
];

export default function BookingCardGrid({
  formik,
  goToNextStep,
}: {
  formik: FormikProps<FormValues>;
  goToNextStep: () => void;
}) {
  return (
    <section className="w-full py-2 mx-auto">
      <ClientCardBatch data={bookingData} formik={formik} goToNextStep={goToNextStep} />
    </section>
  );
}