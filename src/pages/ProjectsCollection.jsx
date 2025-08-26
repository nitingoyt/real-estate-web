import React from "react";
import { pageContent } from "../assets/pageContent";

const ProjectsCollection = () => {
  return (
    <div className="w-full px-4 md:px-8 mt-20">
      <div className="w-full max-w-[1202px] mx-auto">
        <div className="w-full">
          <h2 className="text-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug font-semibold sm:text-left">
            {pageContent.projectCollectionSection.heading}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-10 ">
          {pageContent.projectCollectionSection.projects.map(
            (project, index) => (
              <div
                key={index}
                className="group relative w-full  sm:h-80 md:h-96 lg:h-[480px] overflow-hidden"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition duration-500 group-hover:blur-sm"
                />
                <div
                  className="absolute bottom-3 left-3 flex items-center justify-between bg-white px-3 gap-4 
                             py-4 w-[90%] max-w-[320px] transition-all duration-300 opacity-100 translate-y-0 
                            lg:opacity-0 lg:group-hover:opacity-100 lg:translate-y-4 lg:group-hover:translate-y-0 lg:bottom-6
  "
                >
                  <div className="">
                    <h3 className="font-semibold text-base lg:text-lg truncate max-w-[150px]">
                      {project.title}
                    </h3>
                    <p className="lg:text-base text-sm text-gray-400 hover:text-gray-500 truncate max-w-[150px]">
                      {project.status}
                    </p>
                  </div>
                  <button className="bg-[#0A72AD] text-white px-4 py-3 flex items-center justify-center hover:bg-[#065584] 
                                     cursor-pointer font-semibold">
                    <img
                      className="w-5 h-5 truncate cursor-pointer"
                      src={pageContent.projectCollectionSection.ctaButton_logo}
                      alt="arrow logo"
                    />
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectsCollection;
