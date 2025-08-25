import React from "react";
import { pageContent } from "../assets/pageContent";

const NewsUpdate = () => {
  return (
    <div className="w-full min-h-screen px-4 md:px-8 mt-10">
      <div className=" w-full max-w-[1202px] mx-auto">
        <h2 className="text-black font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
          {pageContent.newsSection.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10 mt-10">
          {pageContent.newsSection.posts.map((post, index) => (
            <div key={index} className=" ">
              <img
                src={post.image}
                alt="news images"
                className="w-auto h-48 sm:h-56 lg:h-[287px] object-cover"
              />
              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-start mt-6">
                <div className="text-black font-semibold">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl ">{post.date.day}</h3>
                  <p className="text-sm">{post.date.month}</p>
                </div>
                <h3 className="text-sm sm:text-base lg:text-lg leading-relaxed ">{post.title}</h3>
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
    </div>
  );
};

export default NewsUpdate;
