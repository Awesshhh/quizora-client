"use client";

import { motion } from "framer-motion";

export default function ProgressBar({ loading }) {
  return (
    <motion.div
      className="fixed top-0 left-0 h-1 bg-yellow-500 z-[99999]"
      initial={{ width: 0 }}
      animate={{ width: loading ? "100%" : 0 }}
      transition={{ duration: loading ? 1.2 : 0.3, ease: "easeInOut" }}
    />
  );
}