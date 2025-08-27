import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { pageContent } from "../assets/pageContent";
import { ArrowLeft, ArrowRight } from "lucide-react";

const Testimonials = () => {
  return (
    <div className="z-10 overflow-x-hidden xl:col-[1/-1] xl:row-[1/3]">
      <div
        className="mx-auto w-full max-w-[1200px] px-4 md:px-8 bg-gradient-to-b from-[#383838] to-[#0f0f0f] 
    flex lg:flex-row flex-col items-center py-8 lg:py-16"
      >
        {/* LEFT SIDE */}
        <div className="w-full lg:w-1/2 flex justify-center items-center overflow-visible">
          <Swiper
            modules={[Navigation]}
            loop
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              prevEl: ".testimonial-prev",
              nextEl: ".testimonial-next",
            }}
            className="overflow-visible w-full lg:h-130"
          >
            {pageContent.customerSection.testimonials.map((t, idx) => (
              <SwiperSlide key={idx} className="flex justify-center">
                {/* Testimonial Card */}
                <div className="relative flex flex-col sm:flex-row gap-4 justify-center items-center overflow-visible w-full max-w-md">
                  <div className="w-40 sm:w-56 md:w-64 lg:w-72 xl:w-80">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-full h-auto object-contain"
                    />
                  </div>

                  {/* Overlay Card */}
                  <div
                    className="lg:absolute relative bg-white w-60 sm:w-64 md:w-72 lg:w-64  min-h-[160px] px-4 py-8 flex flex-col
                             items-center text-center shadow-lg rounded-lg lg:translate-x-1/2 lg:translate-y-1/1 mt-6 lg:mt-0"
                  >
                    <div
                      className="w-12 h-12 sm:w-14 sm:h-14 absolute flex items-center justify-center rounded-full 
                               top-0 left-1/2 -translate-y-1/2 -translate-x-1/2 bg-white shadow-md"
                    >
                      <img
                        src={pageContent.customerSection.quoteIcon}
                        alt="quote"
                        className="object-contain h-5 w-5 sm:h-6 sm:w-6"
                      />
                    </div>

                    <p className="font-semibold text-base sm:text-lg md:text-xl text-gray-900 text-center mb-2">
                      {t.name}
                    </p>

                    <p className="text-xs sm:text-sm md:text-base text-gray-500 mt-2">
                      {t.quote}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-1/2 grid justify-center p-6 lg:p-12 text-white">
          <h2 className="text-xl sm:text-2xl md:text-3xl leading-loose lg:text-4xl font-bold mb-4">
            {pageContent.customerSection.heading}
          </h2>
          <p className="text-gray-300 text-sm sm:text-base leading-loose md:text-lg">
            {pageContent.customerSection.description}
          </p>

          {/* Navigation Buttons desktop */}
          <div className="flex mt-8 lg:mt-10 justify-center lg:justify-end gap-6 lg:gap-10">
            <button
              className="testimonial-prev w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center cursor-pointer 
                             transition-colors duration-300 hover:bg-[#085b8a] "
            >
              <ArrowLeft size={18} className="text-white" />
            </button>
            <button
              className="testimonial-next w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center cursor-pointer
                             transition-colors duration-300 hover:bg-[#085b8a] "
            >
              <ArrowRight size={18} className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
