'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import Image from 'next/image';
import './styles/hero.css';
import { motion } from 'framer-motion';

const slides = [
  'https://images.pexels.com/photos/87223/pexels-photo-87223.jpeg',
  'https://images.pexels.com/photos/439416/pexels-photo-439416.jpeg',
  'https://images.pexels.com/photos/1481105/pexels-photo-1481105.jpeg',
];

export default function ImageCarousel() {
  return (
    <div className="relative w-full h-screen dark:bg-black bg-white">
      {/* 🔳 Dark Overlay */}
      <div className="absolute inset-0 z-10 bg-black/25 bg-opacity-50 pointer-events-none" />

      {/* 🔠 Main Title - Top */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="absolute z-20 w-full top-16 sm:top-24 md:top-64 px-4 sm:px-10 md:left-16 lg:left-32"
      >
        <div className="flex items-center justify-center w-full h-full p-4 rounded-lg">
          <h1 className="text-pink-500 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-widest leading-tight drop-shadow-lg">
            DLM Propratise LTD
          </h1>
        </div>
      </motion.div>

      {/* 🧾 Slogan - Bottom */}
      <motion.div
        initial={{ opacity: 0, y: -60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.4 }}
        className="absolute z-20 w-full bottom-16 sm:bottom-24 md:bottom-96 px-4 sm:px-10 md:right-16 lg:right-32"
      >
        <div className="flex items-center justify-center w-full h-full p-4 rounded-lg">
          <p className="text-pink-400 text-sm sm:text-2xl md:text-4xl lg:text-6xl italic">
            “Your Ultimate Solution”
          </p>
        </div>
      </motion.div>

      {/* 🎞️ Swiper Slides */}
      <Swiper
        modules={[Autoplay]}
        slidesPerView={1.3}
        spaceBetween={20}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        className="w-full h-full"
      >
        {slides.map((src, idx) => (
          <SwiperSlide key={idx} className="relative h-full">
            <div className="image-clip-wrapper relative w-full h-full overflow-hidden">
              <Image
                src={src}
                alt={`Slide ${idx + 1}`}
                fill
                className="object-cover"
                priority
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
