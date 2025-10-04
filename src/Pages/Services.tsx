"use client";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

export default function Services() {
  return (
    <motion.div
      className="absolute top-0 left-0 z-50 flex h-full w-full flex-col items-center justify-center bg-gray-900 text-white"
      initial={{ x: "-100%" }}
      animate={{ x: 0 }}
      exit={{ x: "-100%" }}
      transition={{ duration: 1.8, ease: "easeInOut" }}
    >
      <motion.a
        href="/"
        className="absolute top-8 right-8 z-50 flex items-center space-x-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/10"
        whileHover={{ scale: 1.05, borderColor: "rgba(255, 255, 255, 0.4)" }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
      >
        <FaArrowRight size={14} />
      </motion.a>

      <h1 className="mb-6 text-4xl font-bold">Yacht Services</h1>
      <p className="max-w-2xl text-center text-lg opacity-80">
        Professional maintenance, repair, and exclusive services for luxury
        vessels.
      </p>

      <div className="mt-8 h-1 w-20 rounded-full bg-blue-400" />
    </motion.div>
  );
}
