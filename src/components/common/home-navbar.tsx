import Link from 'next/link';
import Image from 'next/image';

const Navbar = () => {
    return (
        <header className="py-4 rounded-t-xl">
            <div className="w-full px-0 sm:px-6">
                {/* <div className="bg-white sm:bg-[#F4F6F5] rounded-xl px-4 py-3 flex justify-between items-center sm:flex-col sm:items-stretch sm:gap-4">
                    <div className="flex w-full justify-between items-center sm:hidden">
                        <label htmlFor="drawer-toggle" className="cursor-pointer border border-[#265A58] rounded-full p-2">
                            <svg className="h-4 w-4 text-[#265A58]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </label>
                        <Link href="/" className="text-black text-lg font-bold tracking-widest">CT1</Link>
                        <Link href="/profile" className="border border-[#265A58] rounded-full p-2">
                            <svg className="h-4 w-4 text-[#265A58]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A9.003 9.003 0 0012 21a9.003 9.003 0 006.879-3.196M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </Link>
                    </div>
                    <div className="hidden sm:flex w-full justify-between items-center">
                        <Link href="/">
                            <Image src="/logo.png" alt="Capture This One" width={140} height={40} priority />
                        </Link>
                        <nav className="flex items-center gap-4">
                            {[
                                { name: 'Gallery', link: '/gallery' },
                                { name: 'About', link: '/about-us' },
                                { name: 'Contact', link: '/contact-us' },
                                { name: 'Service And Pricing', link: '/services-and-pricing' },
                            ].map(({ name, link }) => (
                                <Link
                                    key={name}
                                    href={link}
                                    className="bg-[#B9CAC4] hover:bg-[#a5b9b2] text-[#1b3c38] text-sm px-5 py-2 rounded-full transition"
                                >
                                    {name}
                                </Link>
                            ))}

                            <Link
                                href="/online-booking"
                                className="bg-[#265A58] text-black text-sm px-5 py-2 rounded-full hover:bg-[#1b4a48] transition"
                            >
                                Book Online
                            </Link>

                            <Link href="/profile" className="border border-[#265A58] rounded-full p-2">
                                <svg
                                    className="h-4 w-4 text-[#265A58]"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M5.121 17.804A9.003 9.003 0 0012 21a9.003 9.003 0 006.879-3.196M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                </svg>
                            </Link>
                        </nav>
                    </div>
                </div> */}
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

export default Navbar;
