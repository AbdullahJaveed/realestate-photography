import React from 'react'

const OurSpeciality = () => {
    return (
        <div className='mt-10'>
            {/* Desktop / Tablet */}
            <div className="bottom-0 right-0 hidden sm:block">
                <div className="bg-[#EAEAEA] px-10 sm:px-16 py-10 flex flex-col sm:flex-row justify-center items-center gap-16 rounded-2xl shadow-md">

                    <div className="text-center">
                        <p className="text-4xl font-extrabold text-gray-900">1,200+</p>
                        <p className="text-lg text-gray-700">Projects Completed</p>
                        <p className="text-sm text-gray-500 mt-1">From real estate shoots to virtual staging</p>
                    </div>

                    <div className="text-center">
                        <p className="text-4xl font-extrabold text-gray-900">10K+</p>
                        <p className="text-lg text-gray-700">Happy Clients</p>
                        <p className="text-sm text-gray-500 mt-1">Trusted by realtors, developers & homeowners</p>
                    </div>

                    <div className="text-center">
                        <p className="text-4xl font-extrabold text-gray-900">750K+</p>
                        <p className="text-lg text-gray-700">Photos Edited</p>
                        <p className="text-sm text-gray-500 mt-1">High-quality enhancements delivered on time</p>
                    </div>

                    <div className="text-center">
                        <p className="text-4xl font-extrabold text-gray-900">15+</p>
                        <p className="text-lg text-gray-700">Years Experience</p>
                        <p className="text-sm text-gray-500 mt-1">Professional expertise in real estate visuals</p>
                    </div>

                </div>
            </div>

            {/* Mobile */}
            <div className="block sm:hidden mt-6">
                <div className="bg-[#EAEAEA] rounded-xl py-6 flex flex-col gap-6 items-center text-black shadow-md">

                    <div className="text-center">
                        <p className="text-3xl font-extrabold">1,200+</p>
                        <p className="text-base opacity-90">Projects Completed</p>
                        <p className="text-xs opacity-70 mt-1">Real estate, staging & editing</p>
                    </div>

                    <div className="text-center">
                        <p className="text-3xl font-extrabold">10K+</p>
                        <p className="text-base opacity-90">Happy Clients</p>
                        <p className="text-xs opacity-70 mt-1">Worldwide real estate partners</p>
                    </div>

                    <div className="text-center">
                        <p className="text-3xl font-extrabold">750K+</p>
                        <p className="text-base opacity-90">Photos Edited</p>
                        <p className="text-xs opacity-70 mt-1">Every photo enhanced with care</p>
                    </div>

                    <div className="text-center">
                        <p className="text-3xl font-extrabold">15+</p>
                        <p className="text-base opacity-90">Years Experience</p>
                        <p className="text-xs opacity-70 mt-1">Experts in property visuals</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OurSpeciality
