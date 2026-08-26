'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    image: '/images/about_slide_1.jpg',
    title: 'सामूहिक विवाह व वधू-वर मेळावा',
    caption: 'विश्वकर्मा पांचाळ सोनार (सुवर्णकार) समाज पुणे - समाज सोहळा व पदाधिकारी',
  },
  {
    id: 2,
    image: '/images/about_slide_2.jpg',
    title: 'सामूहिक उपनयन संस्कार सोहळा',
    caption: 'समाजातील बटु व पदाधिकारी यांचा भव्य सामूहिक संस्कार सोहळा',
  },
];

export default function AboutImageSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 3500); // Auto-slides every 3.5 seconds

    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative rounded-none overflow-hidden shadow-xl group bg-[#24060C] select-none">
      {/* Slide Image Container with Smooth Crossfade */}
      <div className="relative w-full h-[260px] xs:h-[320px] sm:h-[420px] lg:h-[500px]">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              className="object-cover object-center"
            />
            {/* Editorial Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#24060C]/90 via-[#24060C]/30 to-transparent" />
          </div>
        ))}
      </div>

      {/* Slide Caption */}
      <div className="absolute bottom-2.5 left-3 right-14 sm:bottom-4 sm:left-4 sm:right-20 text-white z-20 transition-all duration-300">
        <span className="text-[11px] sm:text-xs font-semibold text-[#DFCA95] uppercase tracking-wider block">
          {slides[currentIndex].title}
        </span>
        <p className="text-sm font-serif font-medium mt-0.5 text-stone-200 line-clamp-2">
          {slides[currentIndex].caption}
        </p>
      </div>

      {/* Left / Right Navigation Controls */}
      <button
        type="button"
        onClick={prevSlide}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#24060C]/70 hover:bg-[#C5A059] text-white hover:text-[#24060C] flex items-center justify-center backdrop-blur-md transition-all opacity-80 group-hover:opacity-100 z-30 shadow-md cursor-pointer"
        aria-label="मागील छायाचित्र"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#24060C]/70 hover:bg-[#C5A059] text-white hover:text-[#24060C] flex items-center justify-center backdrop-blur-md transition-all opacity-80 group-hover:opacity-100 z-30 shadow-md cursor-pointer"
        aria-label="पुढील छायाचित्र"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-2 right-4 flex items-center gap-1.5 z-30">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              index === currentIndex ? 'w-6 bg-[#C5A059]' : 'w-2 bg-white/50 hover:bg-white'
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
