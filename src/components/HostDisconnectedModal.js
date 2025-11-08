// src/components/HostDisconnectedModal.js
"use client";

import { motion, AnimatePresence } from "framer-motion";

export default function HostDisconnectedModal({ visible }) {
  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="host-disconnected-modal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.8 }}
          className="bg-white rounded-lg p-6 w-[320px] text-center shadow-lg"
        >
          <h2 className="text-xl font-bold mb-4 text-gray-800">
            L’hôte a perdu le réseau
          </h2>
          <p className="text-gray-600 mb-6">
            Veuillez patienter le temps que sa connexion soit rétablie…
          </p>

          <div className="flex justify-center items-center">
            <div className="w-10 h-10 border-4 border-gray-300 border-t-gray-500 rounded-full animate-spin"></div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
