import { assets, pageContent } from "../assets/pageContent";
import { FaArrowRightLong } from "react-icons/fa6";

const GetInTouch = () => {
  return (
    <section className="px-4 md:px-8 w-full py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 w-full max-w-[1202px] mx-auto">
        {/* left section image and tile card */}
        <div className="relative grid grid-cols-5 grid-rows-5 sm:grid-cols-4">
          <img
            src={assets.c_bg}
            alt="Architecture image"
            className="col-[1/-2] row-[1/-2] object-cover w-full h-full shadow sm:row-[1/-1]"
          />

          {/* Profile card */}
          <div className="text-background z-10 col-[2/-1] row-[3/-1] mt-auto grid max-h-fit justify-items-center gap-2 bg-gradient-to-br from-[#474747] to-[#222222] px-4 py-8 shadow-2xl sm:col-[3/-1] sm:row-[2/-2] sm:my-auto">
            <img
              src={assets.arch_1}
              alt="Architect avatar"
              className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 object-cover rounded-full"
            />
            <p className="mt-3 text-xl font-semibold text-white">
              {pageContent.teamSection.featured.name}
            </p>
            <p className="text-center leading-relaxed text-[#E5E5E5] max-sm:text-sm">
              {pageContent.teamSection.featured.description}
            </p>
          </div>
        </div>

        {/* right section */}
        <div className="relative flex flex-col justify-center px-4 ">
          <h2 className="text-black font-semibold text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 leading-snug">
            {pageContent.teamSection.heading}
          </h2>
          <p className="text-gray-500 text-base sm:text-lg leading-relaxed">
            {pageContent.teamSection.description}
          </p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-6 sm:mt-8">
            <button
              className="bg-[#0A72AD] text-white shadow-blue-300 shadow-lg px-5 sm:px-6 py-2.5 sm:py-3 text-sm 
                        sm:text-base font-semibold cursor-pointer overflow-hidden transition-all duration-300 
                         hover:ring-3 hover:ring-offset-5 hover:ring-[#0A72AD]"
            >
              {pageContent.teamSection.ctaButtons.label1}
            </button>

            <div className="group flex justify-center items-center gap-2 ">
              <button className="text-black text-sm sm:text-lg font-semibold hover:text-[#0A72AD] transition cursor-pointer">
                {pageContent.teamSection.ctaButtons.label2}
              </button>
              <FaArrowRightLong className="text-[#0A72AD] text-lg sm:text-xl group-hover:ml-2 transform duration-300 mt-1 sm:mt-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
