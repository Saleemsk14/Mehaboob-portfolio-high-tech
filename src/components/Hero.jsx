import React, { useState, useEffect, useRef } from 'react';

const Hero = ({ onPreloadComplete }) => {
  const [text, setText] = useState('MEHABOOB');
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const subtitleRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    // Lock scroll during animation
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';

    const target = "PORTFOLIO";
    const start = "MEHABOOB";
    let iterations = 0;
    let intervalId;
    let timeoutId;

    const imageLoadPromise = new Promise((resolve) => {
      const img = new window.Image();
      img.src = '/assets/hero_center.png';
      if (img.complete) {
        resolve();
      } else {
        img.onload = resolve;
        img.onerror = resolve;
      }
    });

    const delayPromise = new Promise((resolve) => {
      timeoutId = setTimeout(resolve, 1000);
    });

    let isMounted = true;

    Promise.all([imageLoadPromise, delayPromise]).then(() => {
      if (!isMounted) return;

      intervalId = setInterval(() => {
        setText(() => {
          let newText = target.split("").map((letter, index) => {
            if (index < Math.floor(iterations)) {
              return target[index]; // Target letter
            }
            if (index < start.length) {
              return start[index]; // Original letter
            }
            return "";
          }).join("");
          return newText;
        });

        if (iterations >= target.length) {
          clearInterval(intervalId);

          document.body.style.overflow = 'auto'; // Unlock scroll
          if (onPreloadComplete) onPreloadComplete(); // Unlock rest of the website

          const isMobile = window.innerWidth < 768;

          // 1. Move central text container up from 50% to resting place
          if (containerRef.current) {
            containerRef.current.style.transition = 'top 1.5s cubic-bezier(0.645, 0.045, 0.355, 1)';
            containerRef.current.style.top = isMobile ? "20%" : "45%";
          }

          // 2. Fade and slide up Subtitle
          setTimeout(() => {
            if (subtitleRef.current) {
              subtitleRef.current.style.transition = 'transform 1.2s cubic-bezier(0.215, 0.61, 0.355, 1), opacity 1.2s cubic-bezier(0.215, 0.61, 0.355, 1)';
              subtitleRef.current.style.transform = 'translateY(0)';
              subtitleRef.current.style.opacity = '1';
            }
          }, 100);

          // 3. Slide image upward to center
          if (imageRef.current) {
            imageRef.current.style.transition = 'transform 1.5s cubic-bezier(0.215, 0.61, 0.355, 1)';
            imageRef.current.style.transform = 'translateY(0)';
          }
        }
        iterations += 1 / 3; // Controls speed of letter swap
      }, 50); // 50ms per step
    });

    return () => {
      isMounted = false;
      document.body.style.overflow = 'auto';
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [onPreloadComplete]);

  return (
    <section
      className="relative min-h-screen flex items-end justify-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ background: 'radial-gradient(circle, #222222 0%, #000000 80%)' }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>

      <div
        ref={containerRef}
        className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none select-none flex flex-col items-start w-max"
      >
        <h1
          ref={textRef}
          className="text-[16vw] md:text-[10rem] lg:text-[14rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl pr-4 md:pr-8 leading-none uppercase"
        >
          {text}
        </h1>

        <p
          ref={subtitleRef}
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 md:translate-x-0 md:-bottom-12 md:left-auto md:right-0 lg:right-4 text-white text-base md:text-2xl lg:text-3xl drop-shadow-md z-20 opacity-0 w-max translate-y-[50px] whitespace-nowrap"
        >
          <span className="font-bold">Aviation Security</span> <span className="font-light italic text-gray-300">Professional</span>
        </p>
      </div>

      <div
        ref={imageRef}
        className="relative z-10 text-center text-white flex flex-col items-center w-full pointer-events-none translate-y-[100vh]"
      >
        <img
          src="/assets/hero_center.png"
          alt="Hero Center Graphic"
          className="w-full max-w-md object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        />
      </div>
    </section>
  );
};

export default Hero;
