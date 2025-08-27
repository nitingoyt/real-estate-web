import React from "react";
import { pageContent } from "../assets/pageContent";
import CustomerSection from "./CustomerSection";
import Testimonials from "../pages/Testimonials";

const Footer = () => {
  return (
    <nav
      className="text-background bg-gradient-to-br from-[#474747] to-[#222222] py-12 lg:py-24 xl:col-[1/-1] xl:row-[2/5] xl:pt-120"
    >
      <div className="max-w-[1202px] mx-auto px-4 lg:px-0 ">
        {/* Footer section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-18 justify-between  text-white">
          {/* left section */}
          <div className="text-left ">
            <h3 className="font-semibold text-base lg:text-lg ">
              {pageContent.footerSection.about.title}
            </h3>
            <p className="text-gray-400 text-base lg:text-lg mt-4 leading-relaxed">
              {pageContent.footerSection.about.description}
            </p>
            <div className="flex py-4 gap-4 sm:flex-row  overflow-hidden">
              {pageContent.footerSection.about.socials.map((item, index) => (
                <img
                  key={index}
                  src={item.icon}
                  alt={item.name}
                  className="h-10 w-10 p-2 rounded-full object-contain  bg-gray-700 hover:bg-gray-900 transform hover:scale-125 transition-transform duration-300 cursor-pointer overflow-visible"
                />
              ))}
            </div>
          </div>

          {/* right section */}
          <div className="grid grid-cols-2 text-left">
            <div>
              <h3 className="font-semibold text-lg mb-4">
                {pageContent.footerSection.links.heading1}
              </h3>
              <ul className="space-y-6">
                {pageContent.footerSection.links.company.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.url}
                      className="text-gray-400 hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">
                {pageContent.footerSection.links.heading2}
              </h3>
              <ul className="space-y-6">
                {pageContent.footerSection.links.more.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.url}
                      className="text-gray-400 hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Footer;
