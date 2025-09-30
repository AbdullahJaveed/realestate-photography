// import Image from 'next/image';
// import DotHighlighter from './dot-highligher';

// const services = [
//     {
//         title: 'Photo',
//         subtitle: 'Packages',
//         image: '/home-banner.jpg',
//     },
//     {
//         title: 'Photo + 3D Staging',
//         subtitle: 'Packages',
//         image: '/home-banner.jpg',
//     },
//     {
//         title: 'Video',
//         subtitle: 'Packages',
//         image: '/home-banner.jpg',
//     },
//     {
//         title: '360 VR Virtual Tours',
//         subtitle: 'Packages',
//         image: '/home-banner.jpg',
//     },
//     {
//         title: 'Drone Aerial Photography',
//         subtitle: 'Packages',
//         image: '/home-banner.jpg',
//     },
// ];

// const ServiceShowcase = () => {
//     return (
//         <section className="py-16 px-4 sm:px-8 lg:px-2">
//             <div className="max-w-screen-xl mx-auto text-center mb-10">
//                 <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
//                     Photographs that change the <br />
//                     world. Possibly yours.
//                 </h2>
//                 <p className="mt-4 max-w-3xl mx-auto text-sm sm:text-base text-gray-600">
//                     A picture is worth a thousand words, and sometimes a 100 million dollar contract.
//                     For us, great photographs are more than an image – they show a future that people want to be a part of.
//                     A future to believe in. We help clients turn their vision into reality with striking architectural photography that earns the attention of their audience.
//                 </p>
//             </div>
//             <div className="hidden sm:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 px-50">
//                 {services.map((service, index) => (
//                     <div
//                         key={index}
//                         className="relative rounded-xl overflow-hidden shadow-md w-full h-[220px] lg:h-[280px]"
//                     >
//                         <Image
//                             src={service.image}
//                             alt={service.title}
//                             fill
//                             className="object-cover rounded-xl"
//                         />
//                         <div className="absolute top-0 left-0 p-4 text-white rounded-tr-xl rounded-bl-xl">
//                             <h3 className="text-sm sm:text-base font-medium">{service.title}</h3>
//                             <p className="text-[15px] font-normal">{service.subtitle}</p>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//             <div className="sm:hidden mt-10">
//                 <div
//                     id="carousel-scroll"
//                     className="flex gap-4 px-1 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide"
//                 >
//                     {services.map((service, index) => (
//                         <div
//                             key={index}
//                             className="relative min-w-full snap-start rounded-xl overflow-hidden shadow-md"
//                         >
//                             <Image
//                                 src={service.image}
//                                 alt={service.title}
//                                 width={500}
//                                 height={300}
//                                 className="object-cover w-full h-[250px] rounded-xl"
//                             />
//                             <div className="absolute top-0 left-0 p-4 text-white rounded-tr-xl rounded-bl-xl">
//                                 <h2 className="text-base font-bold">{service.title}</h2>
//                                 <p className="text-[15px] font-normal">{service.subtitle}</p>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//                 <DotHighlighter total={services.length} />
//             </div>
//         </section>
//     );
// }
// export default ServiceShowcase;

import Image from 'next/image';
import DotHighlighter from './dot-highligher';

const services = [
    {
        title: 'Photo',
        subtitle: 'High-quality real estate photography',
        image: '/home-banner.jpg',
    },
    {
        title: 'Photo + 3D Staging',
        subtitle: 'Transform empty rooms into beautifully staged spaces',
        image: '/home-banner.jpg',
    },
    {
        title: 'Video',
        subtitle: 'Cinematic property videos to bring listings to life',
        image: '/home-banner.jpg',
    },
    // {
    //     title: '360 VR Virtual Tours',
    //     subtitle: 'Immersive virtual walkthroughs for buyers anywhere',
    //     image: '/home-banner.jpg',
    // },
    // {
    //     title: 'Drone Aerial Photography',
    //     subtitle: 'Showcase properties from stunning aerial perspectives',
    //     image: '/home-banner.jpg',
    // },
];


const ServiceShowcase = () => {
    return (
        <section className="py-20 px-4 sm:px-8 lg:px-12 ">
            {/* Heading */}
            <div className="max-w-screen-xl mx-auto text-center mb-14">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                    Transforming Properties <br /> Into Visual Masterpieces
                </h2>
                <p className="mt-6 max-w-3xl mx-auto text-sm sm:text-lg text-gray-600 leading-relaxed">
                    From high-end photography to immersive virtual tours, we craft visuals that
                    don’t just capture spaces—they sell them. Whether you're a realtor, developer,
                    or homeowner, our services are designed to highlight every property’s potential.
                </p>
            </div>

            {/* Desktop Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className="relative group overflow-hidden rounded-2xl shadow-lg"
                    >
                        {/* Image */}
                        <Image
                            src={service.image}
                            alt={service.title}
                            width={500}
                            height={350}
                            className="w-full h-[350px] object-cover transition-transform duration-500 group-hover:scale-110"
                        />

                        {/* Overlay (hidden until hover) */}
                        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                            <p className="mt-2 text-gray-200">{service.subtitle}</p>
                        </div>
                    </div>
                ))}
            </div>
            {/* Mobile Carousel */}
            <div className="sm:hidden mt-12">
                <div
                    id="carousel-scroll"
                    className="flex gap-5 px-2 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide"
                >
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="relative min-w-full snap-start rounded-2xl overflow-hidden shadow-lg"
                        >
                            <Image
                                src={service.image}
                                alt={service.title}
                                width={500}
                                height={300}
                                className="object-cover w-full h-[260px] rounded-2xl"
                            />
                            <div className="absolute bottom-4 left-4 text-white">
                                <h2 className="text-lg font-bold">{service.title}</h2>
                                <p className="text-sm opacity-90">{service.subtitle}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <DotHighlighter total={services.length} />
            </div>
        </section>
    );
}

export default ServiceShowcase;
