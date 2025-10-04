"use client";
import { useState } from "react";
import { motion, Variants } from "framer-motion";
import ArunaLogoSrc from "../Assets/logo-aruna.jpg";
import bg2 from "../Assets/bg2.jpg";
import bg3 from "../Assets/bg3.png";
import { FaWhatsapp, FaInstagram, FaEnvelope } from "react-icons/fa";

export default function Home() {
  const [hovered, setHovered] = useState<"left" | "right" | null>(null);

  const backgroundStyle = {
    left: `url(${bg2})`,
    right: `url(${bg3})`,
  };

  const fadeSlideUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.3, duration: 0.8, ease: "easeOut" },
    }),
  };

  const fadeScale: Variants = {
    hidden: { opacity: 0, scale: 0.7 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  return (
    <main className="relative flex h-screen w-full flex-col overflow-x-hidden bg-black font-sans select-none md:flex-row">
      <div className="flex h-full w-full flex-col md:flex-row">
        <section
          onMouseEnter={() => setHovered("left")}
          onMouseLeave={() => setHovered(null)}
          className="relative flex h-1/2 basis-full overflow-hidden transition-all duration-500 md:h-full md:basis-1/2"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
            style={{ backgroundImage: backgroundStyle.left }}
          />
          <motion.div
            className="absolute inset-0 bg-gray-950/70 backdrop-blur-sm"
            animate={{
              filter: hovered === "left" ? "grayscale(0%)" : "grayscale(100%)",
              opacity: hovered === "left" ? 0.05 : 0.75,
            }}
            transition={{ duration: 0.8 }}
          />
          <div className="relative z-10 flex h-full flex-col items-center justify-center p-10 text-center md:items-start md:justify-end md:text-left lg:p-20">
            <motion.h1
              className="text-3xl font-extrabold text-white lg:text-5xl"
              variants={fadeSlideUp}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              Aruna Yacht Service
            </motion.h1>

            <motion.p
              className="mt-2 max-w-xl text-base text-white/90 md:mt-4 lg:text-2xl"
              variants={fadeSlideUp}
              initial="hidden"
              animate="visible"
              custom={1}
            >
              Professional yacht maintenance, repair, and service with
              international standards.
            </motion.p>

            <motion.a
              href="/yacht-service"
              className="mt-6 inline-block rounded-full border border-white/40 px-6 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-white/10 hover:shadow-xl lg:text-base"
              variants={fadeSlideUp}
              initial="hidden"
              animate="visible"
              custom={2}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              ← Explore Services
            </motion.a>
          </div>
        </section>

        <section
          onMouseEnter={() => setHovered("right")}
          onMouseLeave={() => setHovered(null)}
          className="relative flex h-1/2 basis-full overflow-hidden transition-all duration-500 md:h-full md:basis-1/2"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
            style={{ backgroundImage: backgroundStyle.right }}
          />
          <motion.div
            className="absolute inset-0 bg-gray-950/70 backdrop-blur-sm"
            animate={{
              filter: hovered === "right" ? "grayscale(0%)" : "grayscale(100%)",
              opacity: hovered === "right" ? 0.05 : 0.75,
            }}
            transition={{ duration: 0.8 }}
          />
          <div className="relative z-10 flex h-full flex-col items-center justify-center p-10 text-center md:items-end md:justify-end md:text-right lg:p-20">
            <motion.h2
              className="text-3xl font-extrabold text-white lg:text-5xl"
              variants={fadeSlideUp}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              Aruna Marine Design
            </motion.h2>

            <motion.p
              className="mt-2 max-w-xl text-base text-white/90 md:mt-4 lg:text-2xl"
              variants={fadeSlideUp}
              initial="hidden"
              animate="visible"
              custom={1}
            >
              Innovative, aesthetic, and functional ship designs for modern
              maritime needs.
            </motion.p>

            <motion.a
              href="/marine-design"
              className="mt-6 inline-block rounded-full border border-white/40 px-6 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-white/10 hover:shadow-xl lg:text-base"
              variants={fadeSlideUp}
              initial="hidden"
              animate="visible"
              custom={2}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              View Designs →
            </motion.a>
          </div>
        </section>
      </div>

      <motion.div
        className="absolute top-1/2 left-1/2 z-30 flex -translate-x-1/2 -translate-y-1/2 transform flex-col items-center md:top-1/2 md:left-1/2 lg:top-[4%] lg:left-[3%] lg:translate-x-0 lg:translate-y-0"
        variants={fadeScale}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="relative flex items-center justify-center">
          <img
            src={ArunaLogoSrc}
            alt="Aruna Logo"
            className="h-16 w-16 rounded-full border-2 border-white/50 object-cover shadow-2xl md:h-20 md:w-20 lg:h-24 lg:w-24"
          />
        </motion.div>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute top-1/2 left-1/2 z-30 flex -translate-x-1/2 -translate-y-1/2 transform flex-col items-center font-[Cinzel] opacity-0 md:opacity-100 lg:top-1/3 lg:left-1/2"
        variants={fadeSlideUp}
        initial="hidden"
        animate="visible"
        custom={3}
      >
        <motion.h1
          className="absolute hidden text-center text-3xl font-bold tracking-widest md:block lg:-rotate-90 lg:text-5xl"
          animate={{
            opacity: 1,
            letterSpacing: ["0.1em", "0.3em"],
          }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <span
            className={`${hovered === "left" ? "text-blue-300" : "text-white"}`}
          >
            ARUNA
          </span>{" "}
          <span
            className={`${hovered === "right" ? "text-red-300" : "text-white"}`}
          >
            MARINE
          </span>
        </motion.h1>
      </motion.div>

      <motion.div
        className="absolute top-6 right-6 z-40 flex flex-row space-x-3"
        variants={fadeSlideUp}
        initial="hidden"
        animate="visible"
        custom={4}
      >
        <motion.a
          href="https://wa.me/6281223189200"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white shadow-lg backdrop-blur-sm transition hover:bg-green-600 md:h-12 md:w-12"
          aria-label="WhatsApp"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaWhatsapp size={20} />
        </motion.a>

        <motion.a
          href="https://instagram.com/arunamarinedesign"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white shadow-lg backdrop-blur-sm transition hover:bg-pink-600 md:h-12 md:w-12"
          aria-label="Instagram"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaInstagram size={20} />
        </motion.a>

        <motion.a
          href=""
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white shadow-lg backdrop-blur-sm transition hover:bg-blue-600 md:h-12 md:w-12"
          aria-label="Email"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaEnvelope size={18} />
        </motion.a>
      </motion.div>
    </main>
  );
}
