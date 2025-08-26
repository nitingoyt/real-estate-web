import React from "react";
import { pageContent } from "../assets/pageContent";

const WhyChooseUs = () => {
  return (
    <div className="w-full  px-4 md:px-8  mt-20 ">
      <div className=" w-full max-w-[1202px] mx-auto">
        {/* Heading & description */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative py-4 sm:py-6 lg:py-10 text-left">
            <div className=" absolute top-0 left-5 w-18 sm:20 lg:w-30 h-2 bg-gradient-to-r from-[#60BBEE] to-[#0A72AD] "></div>
            <h2 className="text-2xl md:text-5xl lg:text-5xl font-bold leading-snug text-gray-900 ">
              {pageContent.differenceSection.heading}
            </h2>
          </div>
          <div className="py-6 lg:py-10 ">
            <p className="text-gray-400 hover:text-gray-500 transition duration-300 text-base sm:text-lg md:text-xl text-left leading-loose">
              {pageContent.differenceSection.description}
            </p>
          </div>
        </div>

        {/* Difference items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-8 mt-8">
          {pageContent.differenceSection.items.map((item, index) => (
            <div key={index} className=" p-3 lg:p-6 ">
              <div className="mb-6 rounded-full py-6 md:py-8 ">
                <div className="w-16 h-16 sm:w-20 sm:h-20  flex items-center justify-center rounded-full overflow-hidden border-4 sm:border-8 mx-auto
                 lg:mx-0 border-blue-200 bg-[#2387C0] hover:bg-[#1c71a2] transform hover:scale-115 transition-transform duration-300">
                  <img src={item.logo} alt="" className="object-contain " />
                </div>
              </div>
              <div className="">
                <h3 className="text-xl lg:text-2xl  text-left font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-400 hover:text-gray-500 transition duration-300 text-left text-base lg:text-lg leading-relaxed mt-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
