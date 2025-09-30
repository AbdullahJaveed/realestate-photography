"use client";

import { Formik, Form, Field } from "formik";

const ClientForm = () => {
  return (
    <Formik
      initialValues={{
        name: "",
        phone: "",
        email: "",
        address: "",
        comments: "",
      }}
      onSubmit={(values) => {
        console.log("Submitted values:", values);
      }}
    >
      <Form className="space-y-5">
        {/* Name + Phone */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <Field
              type="text"
              name="name"
              placeholder="John Doe"
              className="w-full border border-gray-200 px-4 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500 text-black placeholder-black"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone
            </label>
            <Field
              type="text"
              name="phone"
              placeholder="+1 234 567 890"
              className="w-full border border-gray-200 px-4 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500 text-black placeholder-black"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <Field
            type="email"
            name="email"
            placeholder="example@email.com"
            className="w-full border border-gray-200 px-4 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500 text-black placeholder-black"
          />
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Project Address
          </label>
          <Field
            type="text"
            name="address"
            placeholder="123 Main St, City"
            className="w-full border border-gray-200 px-4 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500 text-black placeholder-black"
          />
        </div>

        {/* Comments */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Project Comments
          </label>
          <Field
            as="textarea"
            name="comments"
            placeholder="Tell us more about your project..."
            rows={4}
            className="w-full border border-gray-200 px-4 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500 resize-none text-black placeholder-black"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gray-900 text-white font-semibold py-3 rounded-lg hover:bg-emerald-700 transition"
        >
          Discuss Now
        </button>
      </Form>
    </Formik>
  );
};

export default ClientForm;
