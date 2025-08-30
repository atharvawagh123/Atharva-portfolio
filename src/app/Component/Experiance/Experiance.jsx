"use client";
import React from "react";

const Experiance = () => {
  const ExperianceData = [
    {
      id: 1,
      image: "./imag.png",
      Duration: "May 2025 - present",
      title: "UI Designer and Developer",
      description:
        "Teach UI/UX design principles to students while contributing to live client projects with responsive, user-friendly web interfaces",
      location: "Nagpur, Maharashtra",
    },
    {
      id: 2,
      image: "./imag.png",
      Duration: "Feb 2025 – May 2025",
      title: "UI Developer (Intern)",
      description:
        "Completed a front-end internship focused on building responsive websites using HTML, CSS, and Bootstrap, while collaborating in an Agile team using Git, GitHub, and Trello for version control and task tracking.",
      location: "Nagpur, Maharashtra",
    },
    {
      id: 3,
      image: "./image.png",
      Duration: " Oct 2024 – Nov 2024",
      title: "Web Development Intern",
      description:
        "Developed responsive and interactive web interfaces using HTML, CSS, and JavaScript with a focus on improving user experience and accessibility across platforms.",
      location: "Remote",
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center  ">
      <h1 className="text-3xl font-bold text-[#213b2b] text-center h-full">
        Experiance
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        {ExperianceData.map((item) => {
          return (
            <div
              className="w-full sm:w-[90%] md:w-[400px] px-5 py-5 rounded-lg 
                       hover:shadow-[0_3px_10px_rgb(0,0,0,0.4)] 
                       transform transition duration-500 ease-in-out 
                       hover:-translate-y-2 hover:scale-[1.02] 
                       animate-fade-in mx-auto"
              key={item.id}
            >
              {/* Image / Logo Placeholder */}
              <div className="w-full h-[150px] bg-blue-200 text-center rounded-[14px] flex items-center justify-center overflow-hidden">
                <img
                  src={item.image}
                  alt="Company Logo"
                  className="h-full w-full object-cover rounded-[14px]"
                />
              </div>

              {/* Duration Box */}
              <div className="bg-green-900 p-3 sm:p-4 rounded-[14px] mt-4 w-full text-center">
                <span className="block text-white font-semibold text-sm sm:text-md">
                  {item.Duration}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-lg sm:text-xl font-bold text-[#213b2b] mt-3">
                {item.title}
              </h2>

              {/* Description */}
              <p className="text-gray-700 mt-2 text-sm sm:text-[16px]">
                {item.description}
              </p>

              {/* Location */}
              <p className="text-gray-500 mt-2 text-sm sm:text-[16px]">
                {item.location}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Experiance;
