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
      <About />
      <Skills />
      <Experiance />
      {/* <Testimonial />  */}
      <Projects />
      <Footer />
    </>
  );
}
