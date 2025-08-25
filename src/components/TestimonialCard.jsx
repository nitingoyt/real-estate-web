import React from "react";

const TestimonialCard = ({ name, image, quote, quoteIcon }) => {
  return (
    <div className="relative flex justify-center items-center overflow-visible">
      {/* Customer Image */}
      <div className="w-64 sm:w-72 md:w-80 sm:h-78 md:h-88 lg:h-[344px] ">
        <img src={image} alt={name} className="w-full h-full object-contain" />
      </div>

      {/* Overlay Card */}
      <div className="absolute bg-white w-[260px] h-[171px] translate-x-1/2 translate-y-1/4  px-4 py-10 flex flex-col items-center text-center">
        <div
          className="w-[70px] h-[70px] absolute flex items-center justify-center rounded-full 
                    top-0 left-1/2 -translate-y-1/2 -translate-x-1/2 bg-white shadow-md"
        >
          <img
            src={quoteIcon}
            alt="quote"
            className="object-contain h-6 w-6"
          />
        </div>
        <p className="font-semibold text-lg sm:text-xl text-gray-900 text-center mb-2 ">
          {name}
        </p>
        <p className="text-sm text-gray-500 mt-2">{quote}</p>
      </div>
    </div>
  );
};

export default TestimonialCard;
