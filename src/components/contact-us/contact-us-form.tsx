// 'use client';

// import Image from "next/image";
// import { useState } from "react";

// export default function ContactFormClient() {
//     const [consent, setConsent] = useState(false);

//     return (
//         <form
//             method="POST"
//             action="/api/contact"
//             className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start w-full text-black my-12 px-40"
//         >
//             {/* Left: Form */}
//             <div className="space-y-4 w-full ">
//                 <div>
//                     <h2 className="text-xl font-bold uppercase">Let's Connect!</h2>
//                     <p className="text-sm mt-1">
//                         Feel free to contact directly for future work and collaborations
//                     </p>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                     <input
//                         name="firstName"
//                         type="text"
//                         placeholder="First Name"
//                         className="border rounded px-3 py-2 text-sm w-full"
//                         required
//                     />
//                     <input
//                         name="lastName"
//                         type="text"
//                         placeholder="Last Name"
//                         className="border rounded px-3 py-2 text-sm w-full"
//                         required
//                     />
//                 </div>

//                 <input
//                     name="email"
//                     type="email"
//                     placeholder="example@gmail.com"
//                     className="border rounded px-3 py-2 text-sm w-full"
//                     required
//                 />
//                 <input
//                     name="phone"
//                     type="tel"
//                     placeholder="Phone"
//                     className="border rounded px-3 py-2 text-sm w-full"
//                 />

//                 <textarea
//                     name="message"
//                     placeholder="message..."
//                     className="border rounded px-3 py-2 text-sm w-full"
//                     rows={3}
//                     required
//                 />

//                 {/* Checkbox */}
//                 <div className="flex items-start gap-2 text-sm text-gray-700">
//                     <input
//                         id="consentCheckbox"
//                         type="checkbox"
//                         className="mt-1"
//                         checked={consent}
//                         onChange={(e) => setConsent(e.target.checked)}
//                     />
//                     <p>
//                         I agree to receive marketing and customer service calls and text messages.{" "}
//                         <a href="#" className="underline">Privacy Policy</a> &{" "}
//                         <a href="#" className="underline">Terms of Service</a>
//                     </p>
//                 </div>

//                 <button
//                     type="submit"
//                     className={`w-full py-2 rounded transition ${consent
//                             ? 'bg-[#EAEAEA] text-black hover:bg-[#163c33]'
//                             : 'bg-gray-400 cursor-not-allowed text-black'
//                         }`}
//                     disabled={!consent}
//                 >
//                     Submit
//                 </button>
//             </div>

//             <div className="w-full flex justify-center md:justify-end">
//                 <div className="relative w-full max-w-sm h-110 rounded-lg overflow-hidden">
//                     <Image
//                         src="/image (21).png"
//                         alt="Phone"
//                         fill
//                         className="object-cover"
//                     />
//                 </div>
//             </div>
//         </form>
//     );
// }
'use client';

import Image from "next/image";
import { useState } from "react";

export default function ContactFormClient() {
    const [consent, setConsent] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: '',
    });
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => {
        const { name, value } = e.target;
        setFormData(prev => ({
          ...prev,
          [name]: value,
        }));
      };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                alert("Your message has been sent!");
                setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' });
                setConsent(false);
            } else {
                alert("Failed to send message.");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Something went wrong.");
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-20 py-12 text-black"
        >
            {/* Left Side - Form */}
            <div className="space-y-4 w-full">
                <div>
                    <h2 className="text-2xl font-bold uppercase">Let's Connect!</h2>
                    <p className="text-sm mt-1">
                        Feel free to contact us directly for future work and collaborations.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                        name="firstName"
                        type="text"
                        placeholder="First Name"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="border rounded px-3 py-2 text-sm w-full"
                        required
                    />
                    <input
                        name="lastName"
                        type="text"
                        placeholder="Last Name"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="border rounded px-3 py-2 text-sm w-full"
                        required
                    />
                </div>

                <input
                    name="email"
                    type="email"
                    placeholder="example@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="border rounded px-3 py-2 text-sm w-full"
                    required
                />
                <input
                    name="phone"
                    type="tel"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="border rounded px-3 py-2 text-sm w-full"
                />

                <textarea
                    name="message"
                    placeholder="Your message..."
                    value={formData.message}
                    onChange={handleChange}
                    className="border rounded px-3 py-2 text-sm w-full"
                    rows={3}
                    required
                />

                {/* Checkbox */}
                <div className="flex items-start gap-2 text-sm text-gray-700">
                    <input
                        id="consentCheckbox"
                        type="checkbox"
                        className="mt-1"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                    />
                    <p>
                        I agree to receive marketing and customer service messages.{" "}
                        <a href="#" className="underline">Privacy Policy</a> &{" "}
                        <a href="#" className="underline">Terms of Service</a>
                    </p>
                </div>

                <button
                    type="submit"
                    disabled={!consent}
                    className={`w-full py-2 rounded transition ${consent
                            ? 'bg-[#EAEAEA] text-black hover:bg-[#163c33]'
                            : 'bg-gray-400 cursor-not-allowed text-black'
                        }`}
                >
                    Submit
                </button>
            </div>

            {/* Right Side - Image */}
            <div className="w-full flex justify-center lg:justify-end">
                <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md h-72 sm:h-80 md:h-96 rounded-lg overflow-hidden">
                    <Image
                        src="/image (21).png"
                        alt="Contact"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
            </div>
        </form>
    );
}
