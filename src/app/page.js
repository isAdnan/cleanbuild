"use client";

import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import Project from "../components/Project";
import Footer from "../components/Footer";
import Lenis from "lenis";
import Preloader from "../components/Preloader";
import About from "../components/About";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  // Smooth Scroll Init
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: false });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Preloader Logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false); 
    }, 150); 

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="">
      {isLoading && (
        <Preloader />
      )}

      <div className={`${isLoading ? "opacity-0" : "opacity-100"} transition-opacity duration-700 bg-white`}>
        <Hero />
        <Project />
        <Footer />
      </div>
    </div>
  );
}
