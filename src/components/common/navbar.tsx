import Link from "next/link";
import Image from "next/image";

const Header = () => {
    return (
        <header className="w-full bg-white">
            <div className="mx-auto px-4 sm:px-6 lg:px-0">
                <div className="flex justify-between items-center h-16 sm:hidden">
                    <label htmlFor="drawer-toggle" className="cursor-pointer border border-[#265A58] rounded-full p-2">
                        <svg className="h-4 w-4 text-[#265A58]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </label>
                    <Link href="/" className="text-black text-lg font-bold tracking-widest">LOGO</Link>
                    <Link href="/profile" className="border border-[#265A58] rounded-full p-2">
                        <svg className="h-4 w-4 text-[#265A58]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A9.003 9.003 0 0012 21a9.003 9.003 0 006.879-3.196M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </Link>
                </div>

                <div className="hidden sm:flex justify-between items-center h-13">
                    <div className="flex items-center">
                        <Link href="/" className="block text-black text-lg font-bold tracking-widest">
                            LOGO
                            {/* <Image
                                src="/logo-black.png"
                                alt="CT1 Logo"
                                width={100}
                                height={40}
                                priority
                                className="h-10 w-auto object-contain"
                            /> */}
                        </Link>
                    </div>
                    <nav className="flex space-x-8 text-sm font-medium text-[#111827]">
                        <Link href="/services-and-pricing" className="hover:text-[#EAEAEA] transition">Service And Pricing</Link>
                        <Link href="/gallery" className="hover:text-[#EAEAEA] transition">Gallery</Link>
                        <Link href="/about-us" className="hover:text-[#EAEAEA] transition">About</Link>
                        <Link href="/contact-us" className="hover:text-[#EAEAEA] transition">Contact</Link>
                        <Link href="/online-booking" className="hover:text-[#EAEAEA] transition">Book Online</Link>
                    </nav>
                    <div className="flex items-center">
                        <Link href="/login">
                            <div className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100 transition">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                                    viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"
                                    className="w-5 h-5 text-gray-700">
                                    <path strokeLinecap="round" strokeLinejoin="round"
                                        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a8.25 8.25 0 0115 0" />
                                </svg>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>

            <input type="checkbox" id="drawer-toggle" className="hidden peer" />
            <div className="fixed top-0 left-0 w-full h-full bg-[#F4F6F5] z-50 translate-x-[-100%] peer-checked:translate-x-0 transition-transform duration-300 ease-in-out sm:hidden">
                <div className="flex flex-col items-start p-6 gap-6">
                    <label htmlFor="drawer-toggle" className="ml-auto cursor-pointer border border-[#265A58] rounded-full p-2">
                        <svg className="h-5 w-5 text-[#265A58]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </label>
                    {['Gallery', 'About', 'Contact', 'Book Online'].map((item) => (
                        <Link
                            key={item}
                            href={`/${item === 'Book Online' ? 'book' : item.toLowerCase()}`}
                            className={`text-[#1b3c38] text-lg font-medium w-full text-left`}
                        >
                            {item}
                        </Link>
                    ))}
                </div>
            </div>
        </header>
    );
};

export default Header;
