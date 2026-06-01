"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Hero() {

  const [mouse, setMouse] = useState({
    x: -500,
    y: -500,
  });

  const [smoothMouse, setSmoothMouse] = useState({
    x: -500,
    y: -500,
  });

  useEffect(() => {

    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };

  }, []);

  // SMOOTH DELAY EFFECT
  useEffect(() => {

  let animationFrame: number;

  const animate = () => {

    setSmoothMouse((prev) => ({

      x: prev.x + (mouse.x - prev.x) * 0.08,

      y: prev.y + (mouse.y - prev.y) * 0.08,

    }));

    animationFrame = requestAnimationFrame(animate);
  };

  animate();

  return () => cancelAnimationFrame(animationFrame);

}, [mouse]);

  return (

    <section className="relative h-screen overflow-hidden bg-black">

      {/* YOUR IMAGE */}
<motion.div
  className="absolute inset-0 z-10"
  animate={{
    scale: [1, 1.015, 1],
  }}
  transition={{
    duration: 8,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>
  <Image
    src="/images/you.png"
    alt="You"
    fill
    priority
    className="object-cover object-center"
  />
</motion.div>

      {/* BATMAN REVEAL */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          WebkitMaskImage: `
            radial-gradient(
              ellipse 180px 120px at ${smoothMouse.x}px ${smoothMouse.y}px,
              rgba(255,255,255,1) 0%,
              rgba(255,255,255,0.95) 25%,
              rgba(255,255,255,0.55) 55%,
              transparent 100%
            )
          `,

          maskImage: `
            radial-gradient(
              ellipse 180px 120px at ${smoothMouse.x}px ${smoothMouse.y}px,
              rgba(255,255,255,1) 0%,
              rgba(255,255,255,0.95) 25%,
              rgba(255,255,255,0.55) 55%,
              transparent 100%
            )
          `,
        }}
      >
        <Image
          src="/images/batman.png"
          alt="Batman"
          fill
          priority
          className="
            object-cover
            object-[center_-65px]
            scale-105
            brightness-125
            contrast-125
          "
        />
      </div>

      {/* SOFT GLOW */}
      <div
        className="absolute z-30 pointer-events-none rounded-full blur-3xl"
        style={{
          left: smoothMouse.x - 90,
          top: smoothMouse.y - 90,
          width: "180px",
          height: "180px",
          background:
            "radial-gradient(circle, rgba(255,0,0,0.14) 0%, transparent 70%)",
        }}
      />

      {/* SMOKE */}
<div className="absolute inset-0 z-25 opacity-35 mix-blend-screen pointer-events-none">

  <motion.div
    animate={{
      x: [0, 40, -30, 0],
      y: [0, -20, 20, 0],
    }}
    transition={{
      duration: 18,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="
      absolute
      w-[900px]
      h-[900px]
      rounded-full
      blur-3xl
      bg-white/5
      top-[-250px]
      left-[-200px]
    "
  />

  <motion.div
    animate={{
      x: [0, -30, 20, 0],
      y: [0, 20, -20, 0],
    }}
    transition={{
      duration: 20,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="
      absolute
      w-[700px]
      h-[700px]
      rounded-full
      blur-3xl
      bg-red-900/10
      bottom-[-200px]
      right-[-150px]
    "
  />

</div>

     {/* EDGE RED LIGHT */}
<div
  className="
    absolute
    inset-0
    z-30
    pointer-events-none
  "
  style={{
    background:
      "radial-gradient(circle at center, transparent 45%, rgba(120,0,0,0.22) 100%)",
  }}
/>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/40 z-30" />

      {/* VIGNETTE */}
      <div className="absolute inset-0 z-40 shadow-[inset_0_0_320px_rgba(0,0,0,0.98)]" />

       {/* FILM GRAIN */}
<div
  className="
    absolute
    inset-0
    z-40
    opacity-[0.05]
    mix-blend-screen
    pointer-events-none
  "
  style={{
    backgroundImage:
      "url('https://grainy-gradients.vercel.app/noise.svg')",
  }}
/>


      {/* TEXT */}
      <div className="relative z-50 flex h-full flex-col items-center justify-center">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 0.92, y: 0 }}
          transition={{ delay: 0.4 }}
          className="
            text-white
            text-5xl
            md:text-8xl
            font-extralight
            tracking-[0.55em]
            uppercase
            select-none
          "
        >
          BATMAN
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.45 }}
          transition={{ delay: 0.8 }}
          className="
            mt-6
            text-red-500
            uppercase
            tracking-[0.4em]
            text-xs
            md:text-sm
            select-none
          "
        >
          Hidden Within Shadows
        </motion.p>

      </div>

    </section>
  );
}