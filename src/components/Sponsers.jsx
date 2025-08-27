import React from "react";
import Marquee from "react-fast-marquee";
import { pageContent } from "../assets/pageContent";

const Sponsers = () => {
  return (
    <div className="w-full bg-white px-4 md:px-8 py-10">
      <div className="w-full max-w-[1202px] mx-auto ">
        <Marquee pauseOnHover speed={50} gradient={false}>
          <div className="flex items-center mr-10 space-x-10 ">
            {pageContent.clientsSection.logos.map((logo, idx) => (
              <div
                key={idx}
                className="h-16 w-40 flex items-center justify-center"
              >
                <img
                  src={logo.url}
                  alt={`client-logo-${idx}`}
                  className="h-full w-full object-contain opacity-70 hover:opacity-100 transition"
                />
              </div>
            ))}
          </div>
        </Marquee>
      </div>
    </div>
  );
};

export default Sponsers;
