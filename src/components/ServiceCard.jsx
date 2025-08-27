const ServiceCard = ({ image, title, description }) => {
  return (
    <div className="bg-white w-full sm:w-72 md:w-80 lg:w-96 mx-auto">
      <div className="shadow-md overflow-hidden ">
        <img
          src={image}
          alt={title}
          className="w-full h-auto object-cover hover:scale-105 transform 
        duration-300 hover:shadow-md"
        />
      </div>
      <div className="p-6">
        <h2 className="text-base sm:text-lg  lg:text-2xl  font-semibold text-gray-900 mb-2">
          {title}
        </h2>
        <p
          className="text-gray-400 hover:text-gray-500 transition duration-300 text-sm sm:text-base lg:text-xl
                      md:text-lg leading-relaxed"
        >
          {description}
        </p>
      </div>
    </div>
  );
};

export default ServiceCard;
