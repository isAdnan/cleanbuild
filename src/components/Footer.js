"use client";

import { useEffect } from "react";
import localFont from "next/font/local";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MdArrowOutward } from "react-icons/md";

gsap.registerPlugin(ScrollTrigger);

const helveticaBold = localFont({
  src: "../../public/fonts/helvetica/helvetica-light.ttf",
});

const helveticaInserat = localFont({
  src: "../../public/fonts/helvetica/Helvetica.ttf",
});

const Footer = () => {
  useEffect(() => {
    const footer = document.querySelector(".footer");

    ScrollTrigger.create({
      trigger: footer,
      start: "top bottom", // When footer enters viewport
      end: "bottom top",   // When footer leaves viewport
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;

        // Progress 0.5 means perfectly centered
        // We apply no movement when progress is near 0.5
        const offset = Math.abs(progress - 0.5);

        const movementStrength = offset * 500; // Tune this value for movement amount

        gsap.to(".texts-right", { x: -movementStrength, ease: "none" });
        gsap.to(".texts-left", { x: movementStrength, ease: "none" });
      },
    });
  }, []);

  const socialLinks = [
    { text: "Instagram", href: "https://www.instagram.com/cleanbuild.io" },
    { text: "Youtube", href: "https://www.youtube.com/@heiadnan" },
    { text: "Discord", href: "https://discord.gg/" },
    { text: "Github", href: "https://github.com/cleanbuildstudio" },
  ];

  return (
    <div
      className={`relative h-screen w-full footer-container overflow-hidden ${helveticaInserat.className} bg-[#ffff] footer`}
    >
      {/* Contact Trigger */}
      <div className="absolute top-[70%] @3xs:top-[10%] md:top-[20%] right-5 z-20 ">
        <div className="flex items-center gap-2">
          <h1 className="@3xs:text-[12px]   md:text-[14px] lg:text-[20px]">
            Let&rsquo;s Work Together{" "}
          </h1>
          <span className="text-[#ff0000]">
            <MdArrowOutward />
          </span>
        </div>
        <h1 className="lg:text-[1.5rem] xl:text-[2rem]">hellocleanbuild@gmail.com </h1>
      </div>

      <div className={`absolute @3xs:bottom-[50%] @2xs:bottom-[30%] mg:bottom-[30%] @xs:bottom-[60%] @xs:text-[2rem]/10 @3xs:text-[1.5rem]/7  @3xs:left-10 md:bottom-[30%] md:text-[3rem]/15 lg:bottom-[30%] lg:text-[4rem]/18 xl:top-[30%] xl:text-[5rem]/25 md:left-[6%] lg:left-[10%] xl:left-[10%] left-[20%] text-center z-50 ${helveticaBold.className}`}>
        <h1 className="texts-left ">Consulting</h1>
        <h1 className="texts-right">Branding <span className="text-[#ff0000]">—</span> UI/UX Design</h1>
        <h1 className="texts-left"> <span className="text-[#ff0000]">—</span> Development </h1>
        <h1 className="texts-right"> Optimization

</h1>
      </div>

      {/* Social Links */}
      <div className="absolute @3xs:h-[30vh] @3xs:w-[20vh] md:h-auto md:w-[70vh] bottom-[50%] @3xs:bottom-[5%] @3xs:left-[70%] md:bottom-[5%] left-2 md:left-1/2 md:transform md:-translate-x-1/2 z-20  p-8">
        <div className="grid h-full md:flex  md:w-full content-center md:justify-between xl:gap-1 @3xs:gap-0 @3xs:text-[10px] md:text-[12px] xl:text-[16px]">
          <h1 className="font-bold pointer-events-none @3xs:py-4 md:py-0">{`(SOCIAL)`}</h1>
          {socialLinks.map(({ text, href }, index) => (
            <a
              key={index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-block h-[28px] overflow-hidden"
            >
              <span className="block transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
                {text}
              </span>
              <span className="absolute top-full left-0 block transition-transform duration-300 ease-in-out group-hover:-translate-y-[100%]">
                {text}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Footer Copyright */}
      <div className="absolute bottom-[5%] left-[5%] @3xs:text-[10px] md:text-[12px] xl:text-[16px] z-20 ">
        2025 © cleanbuild. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
