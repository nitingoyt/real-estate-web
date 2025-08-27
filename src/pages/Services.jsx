import React from "react";
import { pageContent } from "../assets/pageContent";
import ServiceCard from "../components/ServiceCard";

const Services = () => {
  return (
    <section className="w-full px-4 md:px-8">
      <div className="w-full max-w-[1202px] mx-auto mb-10">
        <div className="grid grid-cols-1 lg:grid-cols-2  ">
          <div className="py-6 md:py-8 lg:py-10 items-start ">
            <h2 className="text-5xl sm:text-4xl lg:text-6xl text-left font-bold text-gray-900 leading-snug">
              {pageContent.servicesSection.heading}
            </h2>
          </div>
          <div className="py-6 md:py-8 lg:py-10 ">
            <p className=" text-gray-400 hover:text-gray-500 transition duration-300 text-base sm:text-lg leading-loose lg:text-left">
              {pageContent.servicesSection.description}
            </p>
          </div>
        </div>

        {/* cards */}
        <div className="w-full mt-10  mx-auto">
          <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-16">
            {pageContent.servicesSection.services.map((service, idx) => (
              <ServiceCard
                key={idx}
                image={service.image}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
