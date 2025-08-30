"use client"
import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Projects = () => {

    
    const projectDetails = [
      {
        id: 1,
        title: "Diesel Traction Training Centre Website",
        role: "UI/UX Designer",
        tech: "  WordPress, Figma",
        description:
          "Designed and developed a responsive, user-friendly website for the Government-backed DTTC Motibagh institute, focusing on UI design, layout structuring, and content integration.",
        image: "./project/p1.png",
        link: "https://dttcmibnagsecr.com/",
      },
      {
        id: 2,
        title: "MyHub – Social Media Web App",
        role: "Web Developer",
        tech: " MERN Stack, TailwindCSS",
        description:
          "Built a MERN-based social media app featuring JWT authentication, email verification, password reset, post CRUD, likes/dislikes, and user profiles, with a fully responsive TailwindCSS UI.",
        image: "./project/p2.png",
        link: "https://github.com/atharvawagh123/myhub",
      },
      {
        id: 3,
        title: "E-commerce Website",
        role: "Web Developer",
        tech: " MERN stack, TailwindCSS",
        description:
          "Developed an E-commerce website with features including user authentication, order confirmation emails, user history tracking, and PDF billing downloads",
        image: "./project/image.png",
        link: "https://github.com/atharvawagh123/mern-stack-ecommerce",
      },
      {
        id: 4,
        title: "Web Developer Assistant",
        role: "Web Developer",
        tech: " MERN stack, TailwindCSS",
        description:
          " Built an AI-powered web assistant using the Gemini API that provides real-time coding support, suggestions, and best practices for web developers. Developed during a hackathon, it highlights my ability to integrate AI tools and create practical solutions to boost developer productivity",
        image: "./project/p4.png",
        link: "https://github.com/atharvawagh123/chat-bot",
      },
    ];

  return (
    <div className="w-full p-8 ">
      <h1 className="text-3xl font-bold text-center mb-10 text-[#213b2b]">
        Projects
      </h1>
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
        {projectDetails.map((project,index) => (
          <SwiperSlide key={index}>
            <div className="w-full sm:w-[80%] md:w-[45%] lg:w-[371px] flex flex-col shadow-lg hover:scale-[1.05] hover:shadow-2xl transition-transform duration-300 items-start p-4 rounded-lg animate-fade-in gap-[15px]">
              {/* Image or Placeholder */}
              <div className="w-full h-[180px] bg-gray-300 overflow-hidden rounded-lg mb-4">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top" />
              </div>

              {/* Title */}
              <h2 className="text-[16px] sm:text-[18px] font-semibold w-full text-start">
                {project.title}
              </h2>

              {/* Role */}
              <span className="text-[15px] sm:text-[16px] font-medium text-start w-full">
                {project.role}
              </span>

              {/* Tech */}
              <span className="text-[15px] sm:text-[16px] text-[#123125] font-medium text-start w-full">
                {project.tech}
              </span>

              {/* Description */}
              <p className="text-[15px] sm:text-[16px] text-[#296E52] font-medium text-start w-full">
                {project.description}
              </p>

              {/* Button */}
              <a
                className="bg-[#213b2b] text-white px-4 py-2 rounded-lg mt-4 hover:bg-[#1a2a1f] transition-colors duration-300"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                go to project
              </a>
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
}

export default Projects