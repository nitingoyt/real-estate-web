import React from "react";
import { pageContent } from "../assets/pageContent";

const NewsUpdate = () => {
  return (
    <section className="w-full  px-4 md:px-8 py-16">
      <div className=" w-full max-w-[1202px] mx-auto">
        <h2 className="text-black font-semibold text-2xl sm:text-3xl lg:text-5xl">
          {pageContent.newsSection.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10 mt-10">
          {pageContent.newsSection.posts.map((post, index) => (
            <div key={index} className="">
              <div className="shadow-md">
                <img
                  src={post.image}
                  alt="news images"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="w-full flex  gap-6 items-start sm:items-center justify-start mt-6">
                <div className="text-black font-semibold">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl ">
                    {post.date.day}
                  </h3>
                  <h2 className="text-sm">{post.date.month}</h2>
                </div>
                <p className="text-base lg:text-lg leading-relaxed ">
                  {post.title}
                </p>
              </div>
              <p className="text-base lg:text-lg text-gray-400 leading-9 mt-4">
                {post.description}{" "}
                <span className="text-blue-400 hover:text-blue-600 cursor-pointer">
                  Read More
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsUpdate;
