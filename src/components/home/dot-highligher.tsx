'use client';
import { useEffect, useState, useCallback } from 'react';

interface DotHighlighterProps {
    total: number;
    scrollContainerId?: string;
}
const DotHighlighter: React.FC<DotHighlighterProps> = ({ total, scrollContainerId = 'carousel-scroll' }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const detectActiveSlide = useCallback(() => {
       
        const scrollEl = document.getElementById(scrollContainerId);
        if (!scrollEl) return;
      
        const scrollRect = scrollEl.getBoundingClientRect();
        const children = Array.from(scrollEl.children) as HTMLElement[];
        let closest = 0;
        let minDistance = Infinity;
      
        children.forEach((child, index) => {
            const rect = child.getBoundingClientRect();
            const distance = Math.abs(rect.left - scrollRect.left);
            if (distance < minDistance) {
                minDistance = distance;
                closest = index;
            }
        });
        setActiveIndex(closest);
    }, [scrollContainerId]);
    const scrollToSlide = (index: number) => {
        const scrollEl = document.getElementById(scrollContainerId);
        if (!scrollEl) return;

        const target = scrollEl.children[index] as HTMLElement | undefined;
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', inline: 'start' });
        }
    };
    useEffect(() => {
        const scrollEl = document.getElementById(scrollContainerId);
        if (!scrollEl) return;
        scrollEl.addEventListener('scroll', detectActiveSlide, { passive: true });
        detectActiveSlide();
        return () => scrollEl.removeEventListener('scroll', detectActiveSlide);
    }, [detectActiveSlide, scrollContainerId]);

    return (
        <div className="flex justify-center mt-4 gap-2" role="tablist" aria-label="Carousel Navigation">
            {Array.from({ length: total }).map((_, index) => (
                <button
                    key={index}
                    type="button"
                    onClick={() => scrollToSlide(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-colors focus:outline-none ${index === activeIndex ? 'bg-black' : 'bg-gray-300'
                        }`}
                    aria-label={`Go to slide ${index + 1}`}
                    aria-selected={index === activeIndex}
                    role="tab"
                />
            ))}
        </div>
    );
};

export default DotHighlighter;
