'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';

const data = [
  { title: "Project One", image: "https://picsum.photos/600/500?1", url: "#" },
  { title: "Project Two", image: "https://picsum.photos/600/500?2", url: "#" },
  { title: "Project Three", image: "https://picsum.photos/600/500?3", url: "#" },
  { title: "Project Four", image: "https://picsum.photos/600/500?4", url: "#" },
  { title: "Project Five", image: "https://picsum.photos/600/500?5", url: "#" },
];

export default function ParallaxSlider() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [x, setX] = useState(-1);

  const controls = useAnimation();

  const scrollSpeed = 2;

  useEffect(() => {
    let animationFrame;
    let targetX = 0;
    let currentX = 0;
    const slideWidth = 430;

    const handleWheel = (e) => {
      targetX -= e.deltaY * scrollSpeed;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.1;

      const totalWidth = data.length * slideWidth * 2;

      if (currentX < -totalWidth / 2) {
        currentX += totalWidth / 2;
        targetX += totalWidth / 2;
      }
      if (currentX > 0) {
        currentX -= totalWidth / 2;
        targetX -= totalWidth / 2;
      }

      if (trackRef.current) {
        trackRef.current.style.transform = `translateX(${currentX}px)`;
        setX(currentX);
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener('wheel', handleWheel);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('wheel', handleWheel);
    };
  }, []);

  const repeatedData = [...data, ...data, ...data];

  return (
    <div className="relative w-screen h-screen bg-black text-white overflow-hidden">
      <nav className="absolute top-0 left-0 right-0 p-5 flex justify-between z-10">
        <div className="font-bold">Logo</div>
        <div className="space-x-4">
          <a href="#">Home</a>
          <a href="#">Projects</a>
          <a href="#">About</a>
        </div>
      </nav>

      <div ref={containerRef} className="w-full h-full flex items-center overflow-hidden">
        <div ref={trackRef} className="flex absolute will-change-transform z-100">
          {repeatedData.map((item, index) => (
            <div
              key={index}
              className="w-[390px] h-[500px] mx-5 relative flex-shrink-0 group cursor-pointer"
              onClick={() => window.location.href = item.url}
            >
              <div className="w-full h-full overflow-hidden">
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="w-[110%] h-[110%] object-cover scale-[1.1]"
                  
                />
              </div>
              <div className="absolute bottom-8 left-5 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-xs uppercase font-bold mr-2">{item.title}</p>
                <svg className="w-5 h-5 stroke-white" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="absolute bottom-0 left-0 right-0 p-5 flex justify-between z-10">
        <p>&copy; Your Brand</p>
        <p>Built with ❤️</p>
      </footer>
    </div>
  );
}
