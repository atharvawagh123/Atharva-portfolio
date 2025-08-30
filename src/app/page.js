"use client";
import Header from "./Component/Header/Header.jsx";
import { useEffect } from "react";
import About from "./Component/About/About.jsx";
import "@/app/globals.css";
import Skills from "./Component/Skills/Skills.jsx";
import Experiance from "./Component/Experiance/Experiance.jsx";
import Testimonial from "./Component/Testimonial/Testimonial.jsx";
import Projects from "./Component/Projects/Projects.jsx";
import Footer from "./Component/Footer/Footer.jsx";

export default function Home() {

  useEffect(() => {
    if (typeof window !== "undefined") {
      console.log("SSR");
    } else {
      console.log("Client");
    }
  }, []);

  return (
    <>
      <Header />
      
      <section id="about">
        <About />
      </section>

      <section id="skills">
        <Skills />
      </section>

      <section id="experiance">
        <Experiance />
      </section>

      {/* <section id="testimonial">
        <Testimonial />
      </section> */}
      
      <section id="projects">
        <Projects />
      </section>

      <section id="contact">
        <Footer />
      </section>
    </>
  );
}
