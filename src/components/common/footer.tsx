import { EnvelopeIcon, PhoneIcon, GlobeAltIcon } from "@heroicons/react/24/outline";

const Footer = () => {
  return (
    <footer className="bg-black text-white px-6 sm:px-12 py-12">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Section: Branding + Links */}
        <div className="flex flex-col md:flex-row justify-between gap-10">
          {/* Branding */}
          <div className="space-y-3 max-w-sm">
            <h2 className="text-xl font-semibold">JustHome</h2>
            <p className="text-sm text-gray-400">
              Creating beautiful, functional spaces that bring your vision to life.  
              From design to visualization — we make it real.
            </p>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <h3 className="font-medium mb-3">Explore</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Home</a></li>
                <li><a href="#" className="hover:text-white">Archviz</a></li>
                <li><a href="#" className="hover:text-white">Portfolio</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-3">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-3">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">FAQs</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2 max-w-md">
            <h3 className="font-medium">Subscribe to our newsletter</h3>
            <p className="text-sm text-gray-400">
              Get weekly updates on our latest projects and design inspirations.
            </p>
          </div>

          <form className="flex w-full md:w-auto max-w-md gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-gray-900 text-sm px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 text-white placeholder-gray-500"
            />
            <button
              type="submit"
              className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold px-6 py-3 rounded-lg transition"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} JustHome. All rights reserved.</p>

          <div className="flex gap-5">
            <a href="#" aria-label="Email"><EnvelopeIcon className="h-5 w-5 hover:text-white transition" /></a>
            <a href="#" aria-label="Phone"><PhoneIcon className="h-5 w-5 hover:text-white transition" /></a>
            <a href="#" aria-label="Website"><GlobeAltIcon className="h-5 w-5 hover:text-white transition" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
