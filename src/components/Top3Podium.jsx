"use client";

// src/components/Top3Podium.jsx
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import { useState, useEffect, useRef } from "react";

export default function Top3Podium({ top3, totalQuestions, finalLeaderboard, onQuit, isHost, currentUserId, }) {
  const [step, setStep] = useState(0);
  const [showSidebar, setShowSidebar] = useState(false);
  const [activeTab, setActiveTab] = useState("top3");
  const goldRef = useRef(null);
  const bronzeRef = useRef(null);
  const silverRef = useRef(null);

  // Position du joueur courant
  const playerRank = finalLeaderboard.findIndex((p) => p.id === currentUserId) + 1;
  const playerData = finalLeaderboard.find((p) => p.id === currentUserId);

  // Déclenche l’apparition séquentielle : 3 → 2 → 1
  useEffect(() => {
    let timers = [];
    timers.push(
        setTimeout(() => {
            setStep(1);
            if (silverRef.current) {
                silverRef.current.play().catch(() => {
                    console.warn("⚠️ Impossible de lire le son automatiquement (navigateur).");
                });
            }
        }, 1000)
    ); // 3e
    timers.push(
        setTimeout(() => {
            setStep(2)
            if (bronzeRef.current) {
                bronzeRef.current.play().catch(() => {
                    console.warn("⚠️ Impossible de lire le son automatiquement (navigateur).");
                });
            }
        }, 4000)
    ); // 2e
    timers.push(
        setTimeout(() => {
            setStep(3);
            if (goldRef.current) {
                goldRef.current.play().catch(() => {
                console.warn("⚠️ Impossible de lire le son automatiquement (navigateur).");
            });
            }
            // Sidebar auto après 5s
            setTimeout(() => setShowSidebar(true), 5000);
        }, 8000)
    ); // 1er
    return () => timers.forEach((t) => clearTimeout(t));
  }, []);

  if (!top3 || top3.length < 3) return null;

  return (
    <div className="flex h-screen w-full bg-gradient-to-br from-blue-900 to-purple-900 text-white overflow-hidden">
      <div className="flex flex-col items-center justify-center w-[80%] h-full">      
        {/* 🎉 Feu d’artifice / confettis */}
        <Confetti recycle={true} numberOfPieces={400} gravity={0.2} />

        {/* 🔊 Audio fanfare */}
        <audio ref={bronzeRef} src="/sounds/fanfare1.mp3" preload="auto" />
        <audio ref={silverRef} src="/sounds/fanfare1.mp3" preload="auto" />
        <audio ref={goldRef} src="/sounds/fanfare2.mp3" preload="auto" />

        {activeTab === "top3" ? (
            <>
                <h2 className="text-4xl font-bold mb-12">🏆 Podium final</h2>

                <div className="flex items-end justify-center gap-8 relative z-[9999]">
                    {/* 2e place */}
                    {step >= 2 && (<>
                    <motion.div
                        initial={{ y: 200, opacity: 0, scale: 0.8 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col items-center"
                    >
                        <span className="text-xl font-bold bg-white w-32 p-2 text-black mb-2 rounded-lg flex items-center justify-center">{top3[1].name}</span>
                        <div className="bg-gray-400 text-black font-bold w-32 h-32 rounded-lg flex flex-col items-center justify-center shadow-xl">
                        <span className="text-2xl">🥈</span>
                        <span className="text-md">{top3[1].score} pts</span>
                        <span className="text-xs">
                            {top3[1].correctAnswers}/{totalQuestions}
                        </span>
                        </div>
                        <div className="bg-gray-500 w-32 h-16 rounded-t-lg"></div>
                    </motion.div></>
                    )}

                    {/* 1ère place */}
                    {step >= 3 && (
                    <motion.div
                        initial={{ y: 200, opacity: 0, scale: 0.8 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col items-center"
                    >
                        <span className="text-xl font-bold bg-white w-40 p-2 text-black mb-2 rounded-lg flex items-center justify-center">{top3[0].name}</span>
                        <div className="bg-yellow-400 text-black font-bold w-40 h-40 rounded-lg flex flex-col items-center justify-center shadow-xl">
                        <span className="text-3xl">🥇</span>
                        <span className="text-md">{top3[0].score} pts</span>
                        <span className="text-xs">
                            {top3[0].correctAnswers}/{totalQuestions}
                        </span>
                        </div>
                        <div className="bg-yellow-500 w-40 h-24 rounded-t-lg"></div>
                    </motion.div>
                    )}

                    {/* 3e place */}
                    {step >= 1 && (
                    <motion.div
                        initial={{ y: 200, opacity: 0, scale: 0.8 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col items-center"
                    >
                        <span className="text-xl font-bold bg-white w-28 p-2 text-black mb-2 rounded-lg flex items-center justify-center">{top3[2].name}</span>
                        <div className="bg-orange-500 text-black font-bold w-28 h-28 rounded-lg flex flex-col items-center justify-center shadow-xl">
                        <span className="text-xl">🥉</span>
                        <span className="text-md">{top3[2].score} pts</span>
                        <span className="text-xs">
                            {top3[2].correctAnswers}/{totalQuestions}
                        </span>
                        </div>
                        <div className="bg-orange-600 w-28 h-12 rounded-t-lg"></div>
                    </motion.div>
                    )}
                </div>
                {/* Rang joueur si pas dans le top3 */}
                {!isHost && playerRank > 3 && playerData && (
                <div className="mt-8 text-lg font-bold bg-black/40 px-6 py-3 rounded-lg">
                    Ta position : {playerRank}e — {playerData.score} pts
                </div>
                )}
            </>
        ) : (
            <>    
                <h2 className="text-4xl font-bold mb-12">📊 Classement final</h2>
                <div className="w-[70%] bg-white/10 rounded-lg p-6 z-[9999]">
                    <ul className="space-y-2">
                        {finalLeaderboard.map((p, i) => (
                        <motion.li
                            key={p.id}
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: i * 0.05 }}
                            className={`flex justify-between items-center px-3 py-2 rounded ${
                                p.id === currentUserId
                                ? "bg-blue-600 font-bold"
                                : "bg-white/20 hover:bg-gray-700"
                            }`}
                        >
                            <span>
                            {i + 1}. {p.name}
                            </span>
                            <span>{p.score} pts</span>
                        </motion.li>
                        ))}
                    </ul>
                </div>
            </>
        )}
      </div>
      {/* Sidebar avec menu */}
      <AnimatePresence>
        {showSidebar && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.8 }}
            className="h-full w-[20%] bg-gray-800 shadow-xl flex flex-col z-[5000]"
          >
            <h3 className="text-2xl font-bold text-center p-4 border-b border-gray-600">
              Menu
            </h3>
            <ul className="flex-1">
              <li
                className={`p-4 cursor-pointer ${
                  activeTab === "top3" ? "bg-blue-600" : "hover:bg-gray-700"
                }`}
                onClick={() => setActiveTab("top3")}
              >
                🏆 Top 3
              </li>
              <li
                className={`p-4 cursor-pointer ${
                  activeTab === "final" ? "bg-blue-600" : "hover:bg-gray-700"
                }`}
                onClick={() => {
                  setActiveTab("final");
                }}
              >
                📊 Classement final
              </li>
              {/* Options seulement pour l’hôte */}
              {isHost && (
                <>
                    <li
                        className="p-4 cursor-pointer hover:bg-gray-700 text-red-400"
                        onClick={onQuit}
                    >
                        ❌ Quitter
                    </li>
                </>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
