'use client';
import { useState, useEffect } from 'react';
import localFont from 'next/font/local';
import { FaUpRightAndDownLeftFromCenter } from "react-icons/fa6";
import { motion } from 'framer-motion';
import { PiArrowElbowDownRight } from "react-icons/pi";

const helvetica = localFont({
  src: '../../public/fonts/helvetica/Helvetica-Light-Condensed.otf',
});
const helveticaBold = localFont({
  src: '../../public/fonts/helvetica/helvetica_condensed.ttf',
});
const helveticaInserat = localFont({
  src: '../../public/fonts/helvetica/Helvetica.ttf',
});

const projects = [
  {
    name: 'Munched',
    type: ['Design', 'Development'],
    description: (
      <>
        We partnered with <strong>Munched</strong> to design a bold new identity  and website for their food brand. Inspired by fast cravings, playful energy, and clean modern aesthetics, we created a visual experience that feels fresh, fun, and impossible to ignore.
      </>
    ),
    link: 'https://munched.co',
    image: '/videos/entuitive.mp4',
    poster: '/bg.webp', // <-- NEW
  },
  {
    name: 'Beleaf',
    type: ['Design', 'Development'],
    description: (
      <>
        We partnered with <strong>Beleaf</strong> to craft a refreshing  new identity and website for their modern matcha brand. Inspired by mindful living, clean energy, and earthy minimalism, we designed a visual experience that feels calming, vibrant, and unmistakably modern.
      </>
    ),
    link: 'https://cleanbuild.studio',
    image: '/videos/sogai.mp4',
    poster: '/bg.webp',
  },
  {
    name: 'Stillwater',
    type: ['Design', 'Development'],
    description: (
      <>
        We partnered with <strong>StillWater</strong> to shape a moody new identity and digital presence for their indie music project. Inspired by ambient tones, emotional depth, and minimalist aesthetics, we created a visual experience that feels introspective, timeless, and quietly powerful.
      </>
    ),
    link: 'https://yourlink.com',
    image: '/videos/bluebrown.mp4',
    poster: '/bg.webp',
  },
];


const Project = () => {
  const aspectRatio = 4 / 3; // 800 / 600
  const [activeIndex, setActiveIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(0);
  const [imgSize, setImgSize] = useState({ width: 800, height: 600 });
  const [resizeLimits, setResizeLimits] = useState({ min: 240, max: 600 });
  const [isResizing, setIsResizing] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0, width: 800, height: 600 });

  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    let height, min, max;

    if (windowWidth >= 1200) {
      height = 600;
      min = 400;
      max = 700;
    } else if (windowWidth >= 770) {
      height = 400;
      min = 300;
      max = 500;
    } else if (windowWidth >= 500) {
      height = 300;
      min = 240;
      max = 320;
    } else if (windowWidth >= 400) {
      height = 240;
      min = 200;
      max = 320;
    } else {
      height = 200;
      min = 150;
      max = 250;
    }

    const width = height * aspectRatio;
    setImgSize({ width, height });
    setResizeLimits({ min, max });
  }, [windowWidth]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing) return;
      const deltaY = startPos.y - e.clientY;
      const newUnclampedHeight = startPos.height + deltaY;
      const clampedHeight = Math.min(Math.max(newUnclampedHeight, resizeLimits.min), resizeLimits.max);
      const newWidth = clampedHeight * aspectRatio;
      setImgSize({ width: newWidth, height: clampedHeight });
    };

    const handleMouseUp = () => setIsResizing(false);

    if (isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, startPos, resizeLimits]);

  return (
    <div>
      <div className={`text-center border-y border-[#171717] text-[#ff0000] @3xs:text-[28px] lg:text-[34px] md:py-3 lg:py-4 ${helveticaBold.className}`}>
        <h1>Selected Projects</h1>
      </div>

      <div className="flex h-screen w-full overflow-hidden @3xs:flex-col lg:flex-row">
        {projects.map((project, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`flex flex-col relative overflow-hidden border-r border-b border-[#171717] cursor-pointer transition-[flex-grow] duration-700 ease-in-out ${
                isActive ? 'flex-grow-[5]' : 'flex-grow'
              }`}
              style={
                windowWidth < 800
                  ? {
                      height: isActive ? '100%' : '65px',
                      width: '100%',
                      transition: 'all 0.7s ease-in-out',
                    }
                  : {
                      width: isActive ? '100%' : '116.4px',
                      height: '100%',
                      transition: 'all 0.7s ease-in-out',
                    }
              }
            >
              {isActive ? (
                <div className="flex @3xs:h-full @3xs:w-[100vw] lg:w-[83vw] md:p-4 md:gap-2 absolute @3xs:top-0 left-0 z-20">
                  <div className="w-full gap-3 @3xs:p-4 md:p-0">
                    {project.type && (
                      <div className="flex gap-2 flex-wrap mb-2">
                        {project.type.map((tag, idx) => (
                          <div
                            key={idx}
                            className={`px-3 py-1 border border-[#FF0000] rounded-full text-[1rem] @3xs:text-[0.7rem] ${helveticaInserat.className}`}
                          >
                            {tag}
                          </div>
                        ))}
                      </div>
                    )}

                    <p className={`mb-6 flex-1 text-[1.5rem] @3xs:h-[50vh] md:h-[30vh] md:text-[2.2rem] lg:h-[40vh] lg:text-[2.5rem] xl:text-[3rem] sm:text-[3rem] ${helvetica.className}`}>
                      {project.description}
                    </p>

                    <div
                      className="absolute z-30 rounded-xl overflow-hidden shadow-xl group"
                      style={{
                        bottom: '15%',
                        right: `calc(50% - ${imgSize.width / 2}px)`,
                        width: `${imgSize.width}px`,
                        height: `${imgSize.height}px`,
                        transition: isResizing ? 'none' : 'all 0.3s ease',
                      }}
                      onMouseMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        setCursorPos({
                          x: e.clientX + 30,
                          y: e.clientY + 30,
                        });
                      }}
                      onMouseEnter={() => setShowCursor(true)}
                      onMouseLeave={() => setShowCursor(false)}
                    >
                      <video
                        src={project.image}
                        poster={project.poster} // 👈 Add this
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover select-none pointer-events-none"
                      />


                      {showCursor && (
                        <div
                          className="fixed z-[1000] pointer-events-none"
                          style={{
                            top: cursorPos.y,
                            left: cursorPos.x,
                            transform: 'translate(-50%, -50%)',
                          }}
                        >
                          <div className="absolute inset-0 bg-yellow-900 opacity-80 rounded-[4px] z-[-1]" />
                          <div className="relative flex items-center gap-1 p-1">
                            <motion.span
                              initial={{ opacity: 0, x: -5 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.2, ease: 'easeOut' }}
                              className="text-white bg-black/70 p-1 rounded"
                            >
                              <PiArrowElbowDownRight className="w-4 h-4 text-white" />
                            </motion.span>

                            <motion.span
                              initial={{ opacity: 0, x: 5 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.2, ease: 'easeOut', delay: 0.05 }}
                              className="text-white text-[12px] font-semibold px-2 py-1 rounded"
                            >
                              View
                            </motion.span>
                          </div>
                        </div>
                      )}

                      <div
                        onMouseDown={(e) => {
                          e.preventDefault();
                          setStartPos({
                            x: e.clientX,
                            y: e.clientY,
                            width: imgSize.width,
                            height: imgSize.height,
                          });
                          setIsResizing(true);
                        }}
                        className="@3xs:hidden md:block absolute top-2 right-2 w-4 h-4 text-red-500 cursor-nesw-resize z-50"
                        title="Resize"
                      >
                        <FaUpRightAndDownLeftFromCenter />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full w-full flex lg:flex-col @3xs:flex-row justify-between px-6 lg:pb-[7rem] lg:pt-12 items-center gap-4">
                  <div className="flex justify-center">
                    <svg className="w-6 h-6 md:w-5 md:h-5 lg:w-10 lg:h-10" viewBox="0 0 32 32" fill="#FF0000">
                      <line y1="15.5" x2="32" y2="15.5" stroke="#FF0000" />
                      <line x1="15.5" y1="32" x2="15.5" y2="0" stroke="#FF0000" />
                      <rect x="12.6" y="15.3" width="4" height="4" transform="rotate(-45 12.6 15.3)" fill="#FF0000" />
                    </svg>
                  </div>
                  <h2
                    className={`text-xl @3xs:flex-1 lg:flex-0 text-center whitespace-nowrap ${helveticaBold.className} transition-transform duration-500`}
                    style={{
                      transform: windowWidth < 800 ? 'rotate(0deg)' : 'rotate(-90deg)',
                    }}
                  >
                    {project.name}
                  </h2>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Project;
