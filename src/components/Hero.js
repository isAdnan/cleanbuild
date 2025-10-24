"use client";

import { useEffect } from "react";
import localFont from "next/font/local";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

const helvetica = localFont({
  src: '../../public/fonts/helvetica/Helvetica-Light-Condensed.otf',
});

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Detect mobile
    const isMobile = window.innerWidth <= 768;
    const mobileScale = isMobile ? 0.1 : 0.03;

    // Scale Down AFTER Hero leaves viewport
    gsap.fromTo(
      ".hero-image",
      { scale: 1 },
      {
        scale: mobileScale,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".hero-container",
          start: "top top",
          end: "+=300",
          scrub: true,
        },
        transformOrigin: "-10% left",
        immediateRender: false,
      }
    );

    // Scale Up ONLY on Footer
    gsap.fromTo(
      ".hero-image",
      { scale: mobileScale },
      {
        scale: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".footer-container",
          start: "50% 70%",
          end: "bottom bottom",
          scrub: true,
        },
        transformOrigin: "top left",
        immediateRender: false,
      }
    );


  }, []);

  return (
    <div className={`hero-container grid items-center relative @3xs:h-[10vh] overflow-hidden md:h-[20vh] w-full pointer-events-none ${helvetica.className}`}>
      <div className="fixed z-100 w-screen left-1/2  transform -translate-x-1/2 p-2">
        <Image
          src="/spl.png"
          alt="Background"
          className="hero-image relative w-full @3xs:h-[10vh] md:h-[15vh] object-contain"
          style={{ top: 0 }}
          width={1920} 
          height={400} 
          priority
        />
      </div>
    </div>
  );
};

export default Hero;
