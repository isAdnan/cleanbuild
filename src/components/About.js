'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import localFont from 'next/font/local';

gsap.registerPlugin(ScrollTrigger);

const myFont = localFont({
  src: '../../public/fonts/helvetica/Helvetica-Light-Condensed.otf',
});

const helveticaInserat = localFont({
  src: '../../public/fonts/helvetica/Helvetica.ttf',
});

const About = () => {
  useEffect(() => {
    gsap.to(".text-left", {
      x: -50,
      ease: "none",
      scrollTrigger: {
  trigger: ".hero-container",
  start: "top top",
  end: "+=700", // More scroll distance before animation ends
  scrub: true,
}

    });

    gsap.to(".text-right", {
      x: 50,
      ease: "none",
      scrollTrigger: {
  trigger: ".hero-container",
  start: "top top",
  end: "+=700", // More scroll distance before animation ends
  scrub: true,
}

    });
  }, []);

  return (
    <div className="hero-container relative h-[50vh] border-[#171717]">
      {/* Add animated lines */}
      <div className="absolute left-0 top-0 h-full w-[2px] bg-black opacity-0 scale-y-0 v-line" />
      <div className="absolute left-0 bottom-0 w-full h-[2px] bg-black opacity-0 scale-x-0 h-line-bottom" />
      <div className="absolute left-0 top-0 w-full h-[2px] bg-black opacity-0 scale-x-0 h-line-top" />

      <div className="absolute bottom-[10%] text-[5rem]/25 left-[10%] text-center z-50">
        <h1 className="text-left">Consulting</h1>
        <h1 className="text-right">Branding - UX Design</h1>
        <h1 className="text-left"> - Development </h1>
        <h1 className="text-right">Optimization</h1>
      </div>
    </div>
  );
};

export default About;
