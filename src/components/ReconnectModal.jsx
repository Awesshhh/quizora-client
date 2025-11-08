// src/components/ReconnectModal.js
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ReconnectModal({ visible }) {
  const [countdown, setCountdown] = useState(10);
  const [reconnecting, setReconnecting] = useState(false);

  // Timer de reconnexion automatique
  useEffect(() => {
    if (!visible) {
      setCountdown(10);
      setReconnecting(false);
      return;
    }

    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          setReconnecting(true);
          return 10; // reset countdown
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [visible]);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="reconnect-modal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.8 }}
          className="bg-white rounded-lg p-6 w-[400px] text-center shadow-lg"
        >
          <h2 className="text-xl font-bold mb-4 text-gray-800">
            Perte de connexion
          </h2>
          <p className="text-gray-600 mb-4">
            {reconnecting
              ? "Connexion en cours..."
              : `Vous n'êtes plus connecté à internet. Reconnexion automatique dans ${countdown}s`}
          </p>

          <div className="flex justify-center items-center mb-4 space-x-4">
            <div className="flex items-center justify-center w-10 h-10 border-4 border-gray-300 border-t-gray-500 rounded-full animate-spin"></div>
          </div>

          <div className="flex justify-center">
            <button
              className={`flex-1 mr-2 py-2 rounded-lg ${
                reconnecting ? "bg-gray-400 cursor-not-allowed" : "bg-gray-300"
              }`}
              disabled={reconnecting}
            >
              {reconnecting ? "Connexion en cours" : `${countdown}s`}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
