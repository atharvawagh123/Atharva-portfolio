"use client"; // If using app directory in Next.js

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Testimonial = () => {
  const testimonials = [
    {
      id: 1,
      name: "John Doe",
      feedback: "This is an amazing service! Highly recommend it to everyone.",
      image: "https://via.placeholder.com/150",
      workingat: "Student at XYZ University",
      linkdin: "https://www.linkedin.com/in/johndoe",
    },
    {
      id: 2,
      name: "Jane Smith",
      feedback: "Loved it! Helped me grow professionally.",
      image: "https://via.placeholder.com/150",
      workingat: "Software Engineer at ABC Corp",
      linkdin: "https://www.linkedin.com/in/janesmith",
    },
    {
      id: 3,
      name: "Alice Johnson",
      feedback: "Great experience with the team and the platform!",
      image: "https://via.placeholder.com/150",
      workingat: "Intern at DEF Inc.",
      linkdin: "https://www.linkedin.com/in/alicejohnson",
    },
    {
      id: 4,
      name: "Alice Johnson",
      feedback: "Great experience with the team and the platform!",
      image: "https://via.placeholder.com/150",
      workingat: "Intern at DEF Inc.",
      linkdin: "https://www.linkedin.com/in/alicejohnson",
    },
    {
      id: 5,
      name: "Alice Johnson",
      feedback: "Great experience with the team and the platform!",
      image: "https://via.placeholder.com/150",
      workingat: "Intern at DEF Inc.",
      linkdin: "https://www.linkedin.com/in/alicejohnson",
    },
  ];

  return (
    <div className="p-8 text-center">
      <h1 className="text-3xl font-bold text-[#213b2b] mb-6">Testimonials</h1>

      <Swiper
        modules={[Pagination]}
        pagination={{ clickable: true }}
        spaceBetween={30}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="!pb-12" // Give space at bottom for dots
      >
        {testimonials.map((testimonial,index) => (
          <SwiperSlide key={testimonial.id}>
            <div key={index} className=" rounded-3xl  hover:shadow-2xl px-[11px] py-[13px] w-full  justify-center  gap-[20px] flex flex-col items-center text-center transition-transform duration-300 hover:scale-[1.02] ">
              <div className="flex flex-col sm:flex-row items-center sm:items-start justify-center gap-4 sm:gap-[53px]">
                {/* Profile Image */}
                <div className="w-[84px] h-[84px] text-4xl rounded-full flex items-center justify-center bg-[#213b2b] text-white font-semibold">
                  {testimonial.name.charAt(0).toUpperCase()}
                </div>

                {/* Name + Company */}
                <div className="flex flex-col items-center justify-center sm:items-start text-center sm:text-left w-full sm:w-[233px]">
                  <a href={testimonial.linkdin} target="_blank">
                    <h2 className="text-lg font-semibold text-gray-800">
                      {testimonial.name}
                    </h2>
                  </a>

                  <p className="text-sm text-gray-500">
                    {testimonial.workingat}
                  </p>
                </div>
              </div>

              {/* Feedback */}

              <p className="text-[16px] text-gray-700 w-full px-[10px] h-[100px] overflow-hidden text-start sm:text-center md:text-center lg:text-start leading-relaxed">
                {testimonial.feedback}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .swiper-pagination-bullets {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-top: 25px;
        }
        .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: #213b2b;
          opacity: 0.4;
        }
        .swiper-pagination-bullet-active {
          background: #50b498;
          opacity: 1;
        }
      `}</style>
    </div>
  );
};

export default Testimonial;
