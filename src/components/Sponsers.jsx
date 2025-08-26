import React from "react";
import { pageContent } from "../assets/pageContent";

const Sponsers = () => {
  return (
    <div className="w-full bg-white px-4 md:px-8">
      <div className="w-full max-w-[1202px] mx-auto bg-white grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4
                      lg:grid-cols-6 gap-6 md:gap-10 mt-14">
        {pageContent.clientsSection.logos.map((logo, idx) => (
          <div key={idx} className="h-12 sm:h-14 md:h-16 w-24 sm:28 md:32 flex items-center justify-center">
            <img
              src={logo.url}
              alt={`client-logo-${idx}`}
              className="max-h-full max-w-full object-contain opacity-70 hover:opacity-100 transition"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sponsers;
