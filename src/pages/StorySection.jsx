import React from "react";
import { assets, pageContent } from "../assets/pageContent";

const StorySection = () => {
  return (
    <div className="h-auto w-full px-4 md:px-8 mt-20 overflow-hidden">
      {" "}
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full max-w-[1202px] mx-auto gap-8">
        {/* left section image and tile card */}
        <div className="relative">
          <h2 className="text-black font-semibold text-3xl sm:text-4xl lg:text-5xl leading-snug">
            {pageContent.storySection.heading}
          </h2>
          <p className="text-gray-400 text-base lg:text-lg mt-2 lg:mt-4 leading-relaxed">
            {pageContent.storySection.description}
          </p>
          <div className="mt-4 lg:mt-8 ">
            <button
              className="bg-[#0A72AD] text-white shadow-blue-300 shadow-lg px-6 py-3 font-semibold transition-all duration-300 
                          hover:ring-3 hover:ring-offset-5 hover:ring-[#0A72AD] cursor-pointer"
            >
              {pageContent.storySection.ctaButton}
            </button>
          </div>
        </div>

        {/* right section */}
        <div className="w-full shadow-md flex justify-center">
          <img
            src={assets.story_bg}
            alt="building bg"
            className="w-full  h-auto object-cover object-center"
          />
        </div>
      </div>
    </div>
  );
};

export default StorySection;
