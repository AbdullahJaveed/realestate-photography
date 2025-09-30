import Image from "next/image";
import ClientForm from "./client-side-form";

const DiscussProjectForm = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div className="space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Let’s Discuss <span className="text-[#EAEAEA]">Your Project</span>
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Whether you’re planning a small renovation or a large-scale project,
            our team is here to help you every step of the way. Share your
            details and we’ll get back with tailored solutions.
          </p>

          <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100">
            <ClientForm />
          </div>
        </div>

        {/* Right image */}
        <div className="hidden lg:block relative h-[520px]">
          <Image
            src="/h72.png"
            alt="Project discussion"
            fill
            priority
            className="rounded-2xl object-cover shadow-md"
          />
        </div>
      </div>
    </section>
  );
};

export default DiscussProjectForm;
