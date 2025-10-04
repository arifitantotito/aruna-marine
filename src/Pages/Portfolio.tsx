"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, FC } from "react";
import { FaArrowLeft } from "react-icons/fa";
// import Lenis from "@studio-freight/lenis";

import prana from "../Assets/Prana-by-Atzaro-Yacht-1.webp";
import prana_1 from "../Assets/Prana-by-Atzaro-Suites-Slider-1.webp";
import prana_2 from "../Assets/Prana-by-Atzaro-Onboard-Slider-6.webp";
import prana_3 from "../Assets/Prana-by-Atzaro-Yacht-Slider-3.webp";
import prana_4 from "../Assets/Prana-by-Atzaro-Yacht-Slider-5.webp";
import prana_5 from "../Assets/Prana-by-Atzaro-Suites-Slider-8.webp";
import bgHero from "../Assets/bg4.png";

const colors = ["#D4AF37", "#F7E7CE", "#FFFFFF", "#C0C0C0"];

type StaticImageData = string;
interface YachtData {
  name: string;
  mainImage: StaticImageData;
  detailImages: StaticImageData[];
  sketchImages: StaticImageData[];
  description: string;
  bgColorDetail: string;
  bgColorSketch: string;
  layout: "left" | "right";
}

const YACHT_DATA: YachtData[] = [
  {
    name: "PRANA BY ATZARO",
    mainImage: prana,
    detailImages: [prana_1, prana_2, prana_3, prana_4, prana_5],
    sketchImages: [prana_1, prana_2, prana_3, prana_4],
    description:
      "The ultimate luxury Phinisi yacht, designed for unparalleled Indonesian adventures.",
    bgColorDetail: "linear-gradient(to right, #1A1A1A, #101010)",
    bgColorSketch: "linear-gradient(to right, #0D0D0D, #1A1A1A)",
    layout: "left",
  },
  {
    name: "M.V. SALILA 56",
    mainImage: prana,
    detailImages: [prana_4, prana_1, prana_2, prana_3, prana_5],
    sketchImages: [prana_3, prana_2, prana_1, prana_4],
    description:
      "A blend of traditional maritime elegance and modern cruising technology.",
    bgColorDetail: "linear-gradient(to right, #141C29, #222934)",
    bgColorSketch: "linear-gradient(to right, #222934, #141C29)",
    layout: "right",
  },
  {
    name: "M.S.V. El ALEPH 36",
    mainImage: prana,
    detailImages: [prana_4, prana_1, prana_2, prana_3, prana_5],
    sketchImages: [prana_3, prana_2, prana_1, prana_4],
    description: "Sailing excellence with a touch of timeless sophistication.",
    bgColorDetail: "linear-gradient(to right, #1D2D2A, #2F403D)",
    bgColorSketch: "linear-gradient(to right, #2F403D, #1D2D2A)",
    layout: "left",
  },
  {
    name: "M.S.V. ADELAAR 30",
    mainImage: prana_3,
    detailImages: [prana_4, prana_1, prana_5, prana_2, prana_3],
    sketchImages: [prana_1, prana_3, prana_4, prana_2],
    description:
      "The graceful Adelaar, designed for intimate and luxurious voyages.",
    bgColorDetail: "linear-gradient(to right, #2C2825, #3A3530)",
    bgColorSketch: "linear-gradient(to right, #3A3530, #2C2825)",
    layout: "right",
  },
  {
    name: "O2 PROJECT",
    mainImage: prana_5,
    detailImages: [prana_3, prana_5, prana_1, prana_4, prana_2],
    sketchImages: [prana_3, prana_2, prana_1, prana_4],
    description:
      "A forward-looking concept focusing on eco-friendly performance and minimalist luxury.",
    bgColorDetail: "linear-gradient(to right, #0F161E, #1E2B38)",
    bgColorSketch: "linear-gradient(to right, #1E2B38, #0F161E)",
    layout: "left",
  },
];

interface YachtDetailProps {
  data: YachtData;
}

const YachtDetailSection: FC<YachtDetailProps> = ({ data }) => {
  const isStickyLeft = data.layout === "left";
  const stickyOrder = isStickyLeft ? "order-none" : "md:order-last";
  const scrollOrder = isStickyLeft ? "md:order-last" : "order-none";
  const textAlignment = isStickyLeft
    ? "text-center md:text-left"
    : "text-center md:text-right";

  return (
    <motion.div
      className="relative z-10 px-6 py-32 text-white"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      style={{ background: data.bgColorDetail }}
    >
      <div className="grid gap-8 md:grid-cols-2">
        <div className={`relative ${stickyOrder}`}>
          <div className="sticky top-24">
            <h2
              className={`mb-8 font-[Cinzel] text-4xl font-bold ${textAlignment}`}
            >
              {data.name}
            </h2>
            <motion.img
              src={data.mainImage}
              alt={`${data.name} Yacht Concept`}
              className="w-full rounded-xl object-cover shadow-lg md:h-[600px]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              whileHover={{ scale: 1.02 }}
            />
          </div>
        </div>

        <div className={`flex flex-col gap-8 ${scrollOrder}`}>
          {data.detailImages.map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt={`${data.name} Luxury Deck ${i + 1}`}
              className="rounded-xl shadow-lg"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const SketchGridSection: FC<YachtDetailProps> = ({ data }) => (
  <motion.div
    className="relative z-10 px-6 py-32 text-white"
    initial={{ opacity: 0, y: 100 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    style={{ background: data.bgColorSketch }}
  >
    <div className="mx-auto max-w-6xl text-center">
      <h2 className="mb-6 font-[Cinzel] text-4xl font-bold text-[#D4AF37] drop-shadow-lg">
        {data.name} Concept Sketches
      </h2>
      <p className="mb-16 text-lg text-gray-300">
        From vision to reality — the original sketches that inspired{" "}
        <span className="font-semibold text-white">{data.name}</span>.
      </p>
    </div>

    <motion.div
      className="grid gap-6 sm:grid-cols-2 md:grid-cols-3"
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.2 }}
    >
      {data.sketchImages.map((img, i) => (
        <motion.div
          key={i}
          className="relative overflow-hidden rounded-xl shadow-xl"
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: i * 0.1 }}
        >
          <img
            src={img}
            alt={`${data.name} Sketch ${i + 1}`}
            className="w-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-500 hover:opacity-100" />
        </motion.div>
      ))}
    </motion.div>
  </motion.div>
);

export default function Portfolio() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.9]);
  const scale = useTransform(scrollYProgress, [0, 0.1], [0.8, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.4], [50, 0]);
  const hideText = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const blurFilter = useTransform(
    scrollYProgress,
    [0.2, 0.5],
    ["blur(0px)", "blur(8px)"],
  );
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.2],
    ["rgba(0,0,0,0)", "#0B0C10"],
  );

  const renderAnimatedText = (text: string) => (
    <motion.div
      style={{ y: textY, opacity: hideText }}
      className="flex flex-wrap justify-center gap-2"
    >
      {text.split(" ").map((word, wi) => (
        <motion.div key={wi} className="flex whitespace-nowrap">
          {word.split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ color: "#fff" }}
              animate={{ color: colors[(wi * 10 + i) % colors.length] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "mirror",
                delay: i * 0.15,
              }}
              className="text-5xl font-bold tracking-wide"
              style={{ textShadow: `0px 0px 12px rgba(212, 175, 55, 0.5)` }}
            >
              {char}
            </motion.span>
          ))}
        </motion.div>
      ))}
    </motion.div>
  );

  const renderAnimatedParagraph = (text: string) => (
    <motion.div
      style={{ y: textY, opacity: hideText }}
      className="mt-4 flex flex-wrap justify-center"
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ color: "#ddd" }}
          animate={{ color: i % 2 === 0 ? "#C0C0C0" : "#FFFFFF" }}
          transition={{
            duration: 5,
            repeat: Infinity,
            repeatType: "mirror",
            delay: i * 0.05,
          }}
          className="text-lg tracking-wide"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.div>
  );

  return (
    <motion.div
      ref={containerRef}
      className="relative bg-[#1A1A1A] text-white"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      <motion.a
        href="/"
        className="absolute top-8 left-8 z-50 flex items-center space-x-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/10"
        whileHover={{ scale: 1.05, borderColor: "rgba(255, 255, 255, 0.4)" }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
      >
        <FaArrowLeft size={14} />
      </motion.a>

      <motion.div
        style={{ opacity, scale }}
        className="sticky top-0 flex h-screen w-full items-center justify-center"
      >
        <motion.div
          className="absolute inset-0 rounded-lg bg-cover bg-center"
          style={{
            backgroundImage: `url(${bgHero})`,
            filter: blurFilter,
          }}
        />
        <motion.div
          className="absolute inset-0"
          style={{ backgroundColor: bgColor }}
        />
        <motion.div
          className="relative z-10 max-w-4xl px-6 text-center font-[Cinzel]"
          style={{ opacity: hideText }}
        >
          {renderAnimatedText("Aruna Marine Portfolio")}
          {renderAnimatedParagraph(
            "Luxury yacht design and hydrodynamic efficiency.",
          )}
        </motion.div>
      </motion.div>

      <div className="h-[100vh]" />

      {YACHT_DATA.map((yacht) => (
        <div key={yacht.name}>
          <YachtDetailSection data={yacht} />
          <SketchGridSection data={yacht} />
        </div>
      ))}
    </motion.div>
  );
}
