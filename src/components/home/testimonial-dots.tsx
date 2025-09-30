"use client";
import { useEffect, useState } from "react";

type Props = {
  totalPages: number;
  containerClass?: string;
};

const TestimonialDots = ({ totalPages, containerClass = "testimonial-desktop-scroll" }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = document.querySelector(`.${containerClass}`) as HTMLElement;
    if (!container) return;

    const handleScroll = () => {
      const containerWidth = container.offsetWidth;
      const index = Math.round(container.scrollLeft / containerWidth);
      setActiveIndex(index);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [containerClass]);

  const handleClick = (index: number) => {
    const container = document.querySelector(`.${containerClass}`) as HTMLElement;
    if (!container) return;

    const containerWidth = container.offsetWidth;
    container.scrollTo({
      left: containerWidth * index,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  return (
    <div className="flex justify-center gap-3 mt-6">
      {Array.from({ length: totalPages }).map((_, index) => (
        <button
          key={index}
          onClick={() => handleClick(index)}
          className={`w-3 h-3 rounded-full transition ${
            activeIndex === index ? "bg-black" : "bg-gray-300 hover:bg-gray-500"
          }`}
          aria-label={`Go to page ${index + 1}`}
        />
      ))}
    </div>
  );
};

export default TestimonialDots;
