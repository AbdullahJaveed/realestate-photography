
// // 'use client';

// // import React, { useState, useEffect } from 'react';
// // import { DayPicker } from 'react-day-picker';
// // import 'react-day-picker/dist/style.css';
// // import { format } from 'date-fns';
// // import { FormValues } from '@/types/booking-type';
// // import { FormikProps } from 'formik';

// // const timeSlots = ['9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM'];
// // interface Props {
// //     formik: FormikProps<FormValues>;
// //     onAutoBook: () => Promise<boolean>;
// //     goToNextStep: () => void;
// //   }
// // const ScheduleService = () => {
// //     const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
// //     const [selectedTime, setSelectedTime] = useState<string | null>(null);
// //     const [bookedTimes, setBookedTimes] = useState<string[]>([]);
// //     const [loading, setLoading] = useState(false);

// //     const selectedService = {
// //         title: '0–999 Sqft HDR Photography',
// //         price: '$100',
// //         duration: '1 hr',
// //         staff: 'Staff Member #1',
// //         location: 'Client’s place',
// //     };

// //     useEffect(() => {
// //         if (!selectedDate) return;
// //         const fetchBooked = async () => {
// //             const date = format(selectedDate, 'yyyy-MM-dd');
// //             try {
// //                 const res = await fetch(`/api/calendar/booked?date=${date}`);
// //                 const data = await res.json();
// //                 setBookedTimes(data.bookedTimes || []);
// //             } catch (err) {
// //                 console.error('Failed to fetch booked times', err);
// //             }
// //         };
// //         fetchBooked();
// //     }, [selectedDate]);

// //     const handleBooking = async () => {
// //         if (!selectedDate || !selectedTime) return alert('Please select a date and time');
// //         setLoading(true);
// //         const date = format(selectedDate, 'yyyy-MM-dd');
// //         try {
// //             const res = await fetch('/api/calendar/book', {
// //                 method: 'POST',
// //                 headers: { 'Content-Type': 'application/json' },
// //                 body: JSON.stringify({ date, time: selectedTime }),
// //             });
// //             const result = await res.json();
// //             if (result.success) {
// //                 alert('Booking confirmed!');
// //                 setSelectedTime(null);
// //             } else {
// //                 alert(result.message || 'Slot already booked');
// //             }
// //         } catch (err) {
// //             console.error(err);
// //             alert('Something went wrong');
// //         } finally {
// //             setLoading(false);
// //         }
// //     };

// //     return (
// //         <>
// //             {/* Header Text */}
// //             <div className="m-6 text-center lg:text-left">
// //                 <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#EAEAEA]">
// //                     SCHEDULE YOUR SERVICE
// //                 </h2>
// //                 <p className="mt-2 text-sm sm:text-base text-black">
// //                     Check out our availability and book the<br />
// //                     Date and time that works for you
// //                 </p>
// //                 <h3 className="mt-4 font-semibold text-black">Select a Date and Time</h3>
// //             </div>
// //             <section className="w-full mx-auto my-3 p-2 bg-white border rounded-xl shadow-sm">
// //                 <div className="flex flex-col lg:flex-row gap-6">
// //                     {/* Calendar */}
// //                     <div className="w-full lg:w-1/3 p-4 bg-white">
// //                         <DayPicker
// //                             mode="single"
// //                             selected={selectedDate}
// //                             onSelect={setSelectedDate}
// //                             disabled={{ before: new Date() }}
// //                             className="text-black w-full"
// //                         />
// //                     </div>
// //                     {/* Time Slots */}
// //                     <div className="w-full lg:w-2/4 max-h-[350px] overflow-y-auto p-4 bg-white ">
// //                         <h4 className="text-lg font-semibold mb-4 text-black">Select a Time</h4>
// //                         <div className="grid grid-cols-2 gap-3">
// //                             {timeSlots.map((time) => {
// //                                 const isBooked = bookedTimes.includes(time);
// //                                 const isSelected = selectedTime === time;
// //                                 return (
// //                                     <button
// //                                         key={time}
// //                                         disabled={isBooked}
// //                                         onClick={() => setSelectedTime(time)}
// //                                         className={`w-full px-4 py-2 text-sm rounded border transition-all ${isBooked
// //                                             ? 'bg-gray-200 text-black cursor-not-allowed'
// //                                             : isSelected
// //                                                 ? 'bg-[#EAEAEA] text-black border-transparent'
// //                                                 : 'hover:bg-black/10 text-black border-black'
// //                                             }`}
// //                                     >
// //                                         {time}
// //                                     </button>
// //                                 );
// //                             })}
// //                         </div>
// //                     </div>

// //                     {/* Service Details */}
// //                     <div className="w-full lg:w-2/4 p-4 bg-white">
// //                         <h4 className="text-lg font-semibold mb-4 text-black">Service Details</h4>
// //                         <ul className="text-sm text-black space-y-1">
// //                             <li>{selectedService.title}</li>
// //                             <li>
// //                                 {selectedDate && selectedTime
// //                                     ? `${format(selectedDate, 'PPP')} at ${selectedTime}`
// //                                     : 'Select date & time'}
// //                             </li>
// //                             <li>{selectedService.location}</li>
// //                             <li>{selectedService.staff}</li>
// //                             <li>{selectedService.duration} {selectedService.price}</li>
// //                         </ul>
// //                     </div>
// //                 </div>

// //                 {/* Action Buttons */}
// //                 <div className="flex justify-end gap-3 mt-6">
// //                     <button
// //                         className="px-6 py-2 border border-black text-black rounded hover:bg-black hover:text-black transition"
// //                         disabled={loading}
// //                     >
// //                         Cancel
// //                     </button>
// //                     <button
// //                         onClick={handleBooking}
// //                         disabled={!selectedTime || loading}
// //                         className="px-6 py-2 rounded bg-[#EAEAEA] text-black hover:bg-[#163c33] transition disabled:opacity-50"
// //                     >
// //                         {loading ? 'Booking...' : 'Next'}
// //                     </button>
// //                 </div>
// //             </section>
// //         </>
// //     );
// // };

// // export default ScheduleService;
// 'use client';

// import React, { useEffect, useState } from 'react';
// import { DayPicker } from 'react-day-picker';
// import 'react-day-picker/dist/style.css';
// import { format } from 'date-fns';
// import { FormikProps } from 'formik';
// import { FormValues } from '@/types/booking-type';

// interface Props {
//   formik: FormikProps<FormValues>;
//   onAutoBook: () => Promise<boolean>;
//   goToNextStep: () => void;
// }

// const timeSlots = [
//   '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM',
//   '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM',
// ];

// const ScheduleService = ({ formik, onAutoBook, goToNextStep }: Props) => {
//   const [bookedTimes, setBookedTimes] = useState<string[]>([]);
//   const [loading, setLoading] = useState(false);

//   const selectedDate = formik.values.serviceDate;
//   const selectedTime = formik.values.serviceTime;

//   const selectedService = {
//     title: '0–999 Sqft HDR Photography',
//     price: '$100',
//     duration: '1 hr',
//     staff: 'Staff Member #1',
//     location: 'Client’s place',
//   };

//   useEffect(() => {
//     if (!selectedDate) return;

//     const fetchBooked = async () => {
//       try {
//         const res = await fetch(`/api/calendar/booked?date=${selectedDate}`);
//         const data = await res.json();
//         setBookedTimes(data.bookedTimes || []);
//       } catch (err) {
//         console.error('Failed to fetch booked times', err);
//       }
//     };

//     fetchBooked();
//   }, [selectedDate]);

//   const handleBooking = async () => {
//     setLoading(true);
//     const success = await onAutoBook();
//     if (success) {
//       goToNextStep();
//     }
//     setLoading(false);
//   };

//   return (
//     <>
//       {/* Header Text */}
//       <div className="m-6 text-center lg:text-left">
//         <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#EAEAEA]">
//           SCHEDULE YOUR SERVICE
//         </h2>
//         <p className="mt-2 text-sm sm:text-base text-black">
//           Check out our availability and book the<br />
//           Date and time that works for you
//         </p>
//         <h3 className="mt-4 font-semibold text-black">Select a Date and Time</h3>
//       </div>

//       {/* Booking Section */}
//       <section className="w-full mx-auto my-3 p-2 bg-white border rounded-xl shadow-sm">
//         <div className="flex flex-col lg:flex-row gap-6">
//           {/* Calendar */}
//           <div className="w-full lg:w-1/3 p-4 bg-white">
//             <DayPicker
//               mode="single"
//               selected={selectedDate ? new Date(selectedDate) : undefined}
//               onSelect={(date) => {
//                 if (date) {
//                   const formatted = format(date, 'yyyy-MM-dd');
//                   formik.setFieldValue('serviceDate', formatted);
//                 }
//               }}
//               disabled={{ before: new Date() }}
//               className="text-black w-full"
//             />
//           </div>

//           {/* Time Slots */}
//           <div className="w-full lg:w-2/4 max-h-[350px] overflow-y-auto p-4 bg-white">
//             <h4 className="text-lg font-semibold mb-4 text-black">Select a Time</h4>
//             <div className="grid grid-cols-2 gap-3">
//               {timeSlots.map((time) => {
//                 const isBooked = bookedTimes.includes(time);
//                 const isSelected = selectedTime === time;
//                 return (
//                   <button
//                     key={time}
//                     disabled={isBooked}
//                     onClick={() => formik.setFieldValue('serviceTime', time)}
//                     className={`w-full px-4 py-2 text-sm rounded border transition-all ${
//                       isBooked
//                         ? 'bg-gray-200 text-black cursor-not-allowed'
//                         : isSelected
//                         ? 'bg-[#EAEAEA] text-black border-transparent'
//                         : 'hover:bg-black/10 text-black border-black'
//                     }`}
//                   >
//                     {time}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Service Details */}
//           <div className="w-full lg:w-2/4 p-4 bg-white">
//             <h4 className="text-lg font-semibold mb-4 text-black">Service Details</h4>
//             <ul className="text-sm text-black space-y-1">
//               <li>{selectedService.title}</li>
//               <li>
//                 {selectedDate && selectedTime
//                   ? `${format(new Date(selectedDate), 'PPP')} at ${selectedTime}`
//                   : 'Select date & time'}
//               </li>
//               <li>{selectedService.location}</li>
//               <li>{selectedService.staff}</li>
//               <li>
//                 {selectedService.duration} {selectedService.price}
//               </li>
//             </ul>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="flex justify-end gap-3 mt-6">
//           <button
//             className="px-6 py-2 border border-black text-black rounded hover:bg-black hover:text-black transition"
//             disabled={loading}
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleBooking}
//             disabled={!selectedDate || !selectedTime || loading}
//             className="px-6 py-2 rounded bg-[#EAEAEA] text-black hover:bg-[#163c33] transition disabled:opacity-50"
//           >
//             {loading ? 'Booking...' : 'Next'}
//           </button>
//         </div>
//       </section>
//     </>
//   );
// };

// export default ScheduleService;
