// import { useCallback } from "react";
// import Link from "next/link";
// import { FormikProps } from "formik";
// import { FormValues } from "@/types/order-types";
// import React from "react";
// import toast from "react-hot-toast";
// interface StepComponentProps {
//   step: number;
//   formik: FormikProps<FormValues>;
// }
// const StepForBooking = ({ step, formik }: StepComponentProps) => {
//   const steps = [
//     { title: "Select Your Service", component: PhotosSelection },
//     { title: "Enter Property Details", component: PropertyDetails },
//     { title: "Schedule your service", component: BookingCalendar },
//     { title: "Enter Your Detail", component: ClientDetailsForm },
//     { title: "Billing Address", component: BillingAddressForm },
//   ];

//   const activeStep = step >= 1 && step <= steps.length ? step - 1 : 0;

//   const handleBookNow = useCallback(async (): Promise<boolean> => {
//     const { serviceDate, serviceTime } = formik.values;
//     if (!serviceDate || !serviceTime) {
//       toast.error("Please select both date and time.");
//       return false;
//     }

//     const res = await fetch("/api/calendar/book", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         date: serviceDate,
//         time: convertTo24Hour(serviceTime),
//       }),
//     });

//     if (res.ok) {
//       toast.success("Booking successful!");
//       return true;
//     } else {
//       const data = await res.json().catch(() => null);
//       toast.error(data?.message || "Booking failed. Slot may be taken.");
//       return false;
//     }
//   }, [formik.values]);

//   function convertTo24Hour(time12h: string) {
//     const [time, modifier] = time12h.split(" ");
//     let [hours, minutes] = time.split(":").map(Number);
//     if (modifier === "PM" && hours < 12) hours += 12;
//     if (modifier === "AM" && hours === 12) hours = 0;
//     return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
//   }

//   return (
//     <div className="w-full mx-auto px-2 py-8">
//       {/* Desktop Stepper */}
//       <div className="hidden sm:flex items-center justify-center gap-4 flex-wrap mb-4 mt-4">
//         {steps.map((s, index) => {
//           const isActive = index === activeStep;
//           return (
//             <div key={index} className="flex items-center gap-2">
//               <div
//                 className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold 
//              ${isActive ? "bg-[#265A58] text-black" : "bg-gray-300 text-black"}`}
//               >
//                 {index + 1}
//               </div>
//               <span className={`text-sm font-medium ${isActive ? "text-[#265A58]" : "text-gray-500"}`}>
//                 {s.title}
//               </span>
//               {index < steps.length - 1 && (
//                 <span className="w-6 sm:w-10 h-px bg-gray-400" />
//               )}
//             </div>
//           );
//         })}
//       </div>
//       {/* Mobile Stepper */}
//       <div className="sm:hidden flex justify-between items-center px-2 text-sm font-medium">
//         <div className="flex items-center gap-2">
//           <div
//             className="w-6 h-6 rounded-full flex items-center justify-center text-black text-xs font-semibold bg-[#265A58]"
//           >
//             {activeStep + 1}
//           </div>
//           <span className="text-[#265A58]">{`/ ${steps.length}`}</span>
//         </div>
//         <div className="text-center text-[#265A58] truncate">{steps[activeStep].title}</div>
//       </div>

//       {steps.map((s, index) => (
//         <div key={index} className="mb-10">
//           {activeStep === index && (
//             <>
//               <div className="p-0 border-l-0 sm:p-2 sm:border-l-4 sm:border-[#265A58]">
//                 {React.createElement(s.component, {
//                   formik,
//                   ...(s.title === "Book Your HDR" && { onAutoBook: handleBookNow }),
//                 })}
//               </div>

//               <div className="flex justify-between mt-4">
//                 {activeStep > 0 ? (
//                   <Link
//                     href={`?step=${activeStep}`}
//                     scroll={false}
//                     className="px-4 py-2 bg-black text-black rounded text-sm"
//                   >
//                     Go Back
//                   </Link>
//                 ) : <div />}

//                 {activeStep < steps.length - 1 ? (
//                   <Link
//                     href={`?step=${activeStep + 2}`}
//                     scroll={false}
//                     className="px-4 py-2 bg-[#265A58] text-black rounded text-sm"
//                     onClick={async (e) => {
//                       if (steps[activeStep].title === "Schedule your service") {
//                         e.preventDefault();
//                         const success = await handleBookNow();
//                         if (success) {
//                           window.location.href = `?step=${activeStep + 2}`;
//                         }
//                       }
//                     }}
//                   >
//                     {steps[activeStep + 1]?.title || 'Next'}
//                   </Link>
//                 ) : (
//                   <button type="submit" className="px-4 py-2 bg-[#265A58] text-black rounded text-sm">
//                     Submit
//                   </button>
//                 )}
//               </div>
//             </>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// };

// export default StepForBooking;
