"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";

// Import react-icons
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiMongodb,
  SiTailwindcss,
  SiExpress,
  SiFigma,
  SiAngular,
} from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 className="text-orange-600 text-3xl" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-600 text-3xl" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-500 text-3xl" /> },
  { name: "React", icon: <FaReact className="text-sky-500 text-3xl" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-black text-3xl" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-600 text-3xl" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-700 text-3xl" /> },
  { name: "Angular", icon: <SiAngular className="text-red-600 text-3xl" /> },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-sky-400 text-3xl" />,
  },
  { name: "Git", icon: <FaGitAlt className="text-red-600 text-3xl" /> },
  {
    name: "Express.js",
    icon: <SiExpress className="text-gray-800 text-3xl" />,
  },
  { name: "Figma", icon: <SiFigma className="text-purple-500 text-3xl" /> },
];

export default function Skills() {
  return (
    <section className="py-12 px-4 bg-white">
      <h2 className="text-3xl font-bold text-center mb-10 text-[#213b2b]">
        Skills
      </h2>

      <div className="relative">
        <Swiper
          spaceBetween={20}
          pagination={{ clickable: true }}
          breakpoints={{
            320: { slidesPerView: 2 },
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          }}
          className="!pb-12"
        >
          {skills.map((skill, index) => (
            <SwiperSlide key={index}>
              <div className="h-[120px] flex flex-col gap-2 items-center justify-center bg-white border border-[#213b2b] rounded-xl shadow-md hover:shadow-lg transition text-[#213b2b] font-semibold text-lg">
                {skill.icon}
                <span>{skill.name}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Style Swiper pagination dots */}
        <style jsx global>{`
          .swiper-pagination {
            bottom: 0px !important;
            text-align: center;
          }
          .swiper-pagination-bullet {
            background-color: #213b2b;
            opacity: 0.7;
          }
          .swiper-pagination-bullet-active {
            opacity: 1;
            transform: scale(1.2);
          }
        `}</style>
      </div>
    </section>
  );
}
