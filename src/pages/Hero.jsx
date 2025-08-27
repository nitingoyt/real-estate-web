import React from "react";
import { assets, pageContent } from "../assets/pageContent";
import Navbar from "../components/Navbar";

const Hero = () => {
  return (
    <div className=" w-full overflow-hidden  ">
      <div className=" bg-gradient-to-r from-[#383838] to-[#0f0f0f]">
        <nav className="px-4 md:px-8">
          <Navbar />
        </nav>

        <div className="flex flex-col lg:flex-row items-center lg:items-start w-full max-w-[1200px] mx-auto gap-12 md:gap-16 lg:gap-18 ">
          {/* LEFT: Hero Text */}
          <div className="lg:w-1/2 text-left px-4 lg:px-0">
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-tight">
              {pageContent.heroSection.heading}
            </h1>

            <p
              className="text-gray-400 hover:text-gray-300 transition duration-300 text-lg max-w-md 
                          md:max-w-lg mt-6 leading-relaxed"
            >
              {pageContent.heroSection.subHeading}
            </p>

            <button
              className="mt-8 bg-gradient-to-r from-[#60BBEE] to-[#0A72AD] text-white shadow-md shadow-[#131313]
                        duration-300 transition-colors font-semibold px-4 py-2 md:px-6 md:py-3 text-sm md:text-base cursor-pointer"
            >
              {pageContent.heroSection.ctaButton}
            </button>

            {/* Stats */}
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-6 md:gap-12 mt-12">
              {pageContent.heroSection.stats.map((stat, i) => (
                <div key={i} className="text-white">
                  <h2 className="text-4xl font-bold">
                    {stat.value}
                    <span className="text-[#60BBEE] hover:text-[#2e99d7]">
                      {pageContent.heroSection.plus}
                    </span>
                  </h2>
                  <p className="text-gray-400 hover:text-gray-300 transition duration-300 font-semibold text-lg mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Hero Image */}
          <div className="relative lg:w-1/2 flex flex-col sm:flex-row  justify-center lg:justify-end">
            <div className="">
              <img
                src={assets.heropng}
                alt="hero"
                className="w-full sm:w-full lg:max-w-lg h-auto object-cover mx-auto "
              />
            </div>

            {/* Info Box Overlay */}
            <div
              className="lg:absolute relative w-full lg:w-auto bottom-0 md:-bottom-2 right-0 flex flex-col md:flex-row
                           gap-4 md:gap-6 p-4 md:p-6 text-white shadow-2xl max-w-full lg:max-w-[745px] bg-gradient-to-r
                           from-[#399FD8] via-[#0775B4] to-[#003756]"
            >
              {/* Left Info */}
              <div className="text-left">
                <p className="font-medium text-sm lg:text-lg ">
                  {pageContent.navbar.logo.title}
                </p>
                <p className="font-bold text-lg  lg:text-2xl">
                  {pageContent.navbar.logo.highlight}
                </p>
              </div>

              {/* Middle Highlight */}
              <div className="relative">
                <div className="flex items-center gap-3">
                  <h3 className="text-4xl font-bold">
                    {pageContent.aboutSection.highlight.year}
                  </h3>
                  <p className="font-medium text-lg">
                    {pageContent.aboutSection.highlight.yeartext}
                  </p>
                </div>
                <h3 className="text-xl font-semibold">
                  {pageContent.aboutSection.highlight.label}
                </h3>
                <img
                  src={assets.settingSvg}
                  alt="settings icon"
                  className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-6 h-6"
                />
              </div>

              {/* Right Description */}
              <p className="text-gray-300 text-sm  leading-relaxed">
                {pageContent.aboutSection.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
