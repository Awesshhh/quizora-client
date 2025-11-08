"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/context/AuthContext.jsx";

export default function GameModeSelector() {
  const { t } = useTranslation();
  const router = useRouter();
  const { user, isAuthenticated, loading } = useAuth();

  // 🔹 Récupération du quiz depuis sessionStorage
  const quizJson = typeof window !== "undefined" ? sessionStorage.getItem("selectedQuiz") : null;
  const quiz = quizJson ? JSON.parse(quizJson) : null;

  // 🔹 Redirection si utilisateur non connecté
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/signin");
    }
  }, [isAuthenticated, loading, router]);

  // 🔹 Redirection vers dashboard si aucun quiz n’est sélectionné
  useEffect(() => {
    if (!loading && isAuthenticated && !quiz) {
      router.replace(`/dashboard/${user?.role ?? "professional"}`);
    }
  }, [loading, isAuthenticated, quiz, router, user?.role]);

  const handleStart = (mode) => {
    // Le quiz est déjà dans sessionStorage
    if (mode === "team") {
      router.push("/live/team");
      return;
    }
    sessionStorage.setItem("selectedMode", mode);
    router.push(`/live/lobby?mode=${encodeURIComponent(mode)}`);
  };

  const gameModes = [
    { id: "classic", title: t("classic_mode"), desc: t("classic_mode_desc"), color: "green", bg: "bg-green-800", mode: "classic" },
    { id: "expert", title: t("expert_mode"), desc: t("expert_mode_desc"), color: "yellow", bg: "bg-yellow-800", mode: "expert" },
    { id: "hell", title: t("hell_mode"), desc: t("hell_mode_desc"), color: "red", bg: "bg-red-800", mode: "hell" },
    { id: "team", title: t("team_mode"), desc: t("team_mode_desc"), color: "blue", bg: "bg-blue-800", mode: "team" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#603494] to-[#0a0b2e] text-white">
      <button
        onClick={() => router.back()}
        className="flex items-center bg-gray-200/5 absolute top-4 left-4 text-lg hover:bg-gray-200/10 py-2 px-4 rounded-lg"
      >
        <i className="ri-arrow-left-line" />
        <span className="ml-2">{t("back")}</span>
      </button>

      <h1 className="text-4xl font-bold mb-10">{t("select_mode")}</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-11/12 md:w-2/3">
        <AnimatePresence mode="wait">
          {gameModes.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className={`${item.bg} p-8 rounded-2xl shadow-lg hover:scale-105 transition cursor-pointer`}
            >
              <h2 className="text-2xl font-bold mb-2">{item.title}</h2>
              <p className="text-gray-300 mb-4">{item.desc}</p>
              <button
                onClick={() => handleStart(item.mode)}
                className={`bg-${item.color}-600 hover:bg-${item.color}-700 cursor-pointer px-6 py-3 rounded-lg font-semibold`}
              >
                {t("start")}
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
