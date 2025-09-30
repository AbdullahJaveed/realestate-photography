import Image from 'next/image';
import Navbar from '../common/home-navbar';

const Hero = () => {
  return (
    <>
      <section className="w-full relative rounded-xl overflow-hidden shadow-sm">
        <div className="relative w-full sm:h-[80vh] sm:min-h-[800px] min-h-[100px] h-[30vh]">
          <div className="absolute inset-0 -z-10">
            <Image
              src="/home-banner.jpg"
              alt="Real Estate Background"
              fill
              priority
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center sm:justify-start sm:items-start sm:top-36 sm:left-20 z-10 text-black px-4 text-center sm:text-left">
            <div className="max-w-[90%] sm:max-w-[600px]">
              <h1 className="text-3xl sm:text-5xl font-bold">Real Estate</h1>
              <p className="text-xl sm:text-3xl italic mt-2">Visualizations</p>
            </div>
          </div>
        </div>
        
      </section>

   
    </>
  );
};

export default Hero;
