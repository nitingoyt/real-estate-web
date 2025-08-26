import { assets, pageContent } from "../assets/pageContent";
import { FaArrowRightLong } from "react-icons/fa6";

const GetInTouch = () => {
  return (
    <div className="px-4 md:px-8 w-full mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 grid-  gap-8 lg:gap-16 w-full  max-w-[1202px] mx-auto">
        {/* left section image and tile card */}
        <div className="relative ">
          <img
            src={assets.c_bg}
            alt="building bg"
            className="w-full h-auto object-cover"
          />
          {/* card profile */}
          <div className="relative lg:absolute lg:translate-x-1/2 lg:translate-y-1/2  lg:top-4 lg:right-4 w-64 sm:w-72 md:w-[290px] h-auto p-6  bg-gradient-to-b from-[#474747] to-[#222222]">
            <div className="flex justify-center items-center">
              <img
                className="object-cover object-center h-auto"
                src={assets.arch_1}
                alt="Woman looking front"
              />
            </div>
            <div className="text-white text-center px-4 mt-4">
              <h2 className="font-semibold text-2xl mb-2">
                {pageContent.teamSection.featured.name}
              </h2>
              <p className="text-sm text-[#E5E5E5]">
                {pageContent.teamSection.featured.description}
              </p>
            </div>
          </div>
        </div>

        {/* right section */}
        <div className="relative flex flex-col justify-center px-2 lg:ml-20">
          <h2 className="text-black font-semibold text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 leading-snug">
            {pageContent.teamSection.heading}
          </h2>
          <p className="text-gray-500 text-base sm:text-lg leading-relaxed">
            {pageContent.teamSection.description}
          </p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-6 sm:mt-8">
            <button className="bg-[#0A72AD] text-white hover:text-gray-900 px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold  shadow hover:bg-[#095d8a] transition cursor-pointer">
              {pageContent.teamSection.ctaButtons.label1}
            </button>
            <button className="text-black text-sm sm:text-lg font-semibold hover:text-[#0A72AD] transition cursor-pointer">
              {pageContent.teamSection.ctaButtons.label2}
            </button>
            <FaArrowRightLong className="text-[#0A72AD] text-lg sm:text-xl mt-1 sm:mt-0" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetInTouch;
