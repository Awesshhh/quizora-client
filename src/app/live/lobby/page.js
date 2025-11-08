"use client";
// src/app/live/lobby/page.js

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import QRCode from "react-qr-code";
import socket from "@/lib/socket"; // ajuste le chemin si besoin
import { motion, AnimatePresence } from "framer-motion";
import ReconnectModal from "@/components/ReconnectModal";
import { useAuth } from "@/context/AuthContext.jsx";
import { useTranslation } from "react-i18next";

export default function Lobby() {
  const { t } = useTranslation();
  const router = useRouter();
  const { user, isAuthenticated, loading } = useAuth();

  // quiz + mode récupérés depuis sessionStorage (définis depuis l’écran précédent)
  const [quiz, setQuiz] = useState(null);
  const [mode, setMode] = useState(null);

  const [pin, setPin] = useState(null);
  const [participants, setParticipants] = useState([]);

  const [disconnected, setDisconnected] = useState(false);
  const [countdown, setCountdown] = useState(10);

    // écoute disconnect / connect
  useEffect(() => {
    const handleOffline = () => setDisconnected(true);
    const handleOnline = () => {
      setDisconnected(false);
      setCountdown(10);
      if (!socket.connected) socket.connect();
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);


  // auto retry
  useEffect(() => {
    if (!disconnected) return;

    const interval = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) {
          if (!socket.connected) socket.connect(); // tentative de reconnexion
          return 10;
        }
        return c - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [disconnected]);

  // sécurité navigation
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/signin");
    }
  }, [isAuthenticated, router, loading]);

  // charger quiz/mode depuis sessionStorage
  useEffect(() => {
    const q = sessionStorage.getItem("selectedQuiz");
    const m = sessionStorage.getItem("selectedMode");
    if (q && m) {
      setQuiz(JSON.parse(q));
      setMode(m);
    }
  }, []);

  // alerte fermeture onglet
  useEffect(() => {
    const beforeUnloadHandler = (e) => {
      e.preventDefault();
      e.returnValue =
        "Si vous quittez, la partie sera perdue. Voulez-vous vraiment quitter ?";
    };
    window.addEventListener("beforeunload", beforeUnloadHandler);
    return () => window.removeEventListener("beforeunload", beforeUnloadHandler);
  }, []);

  // création partie + écoute participants
  useEffect(() => {
    // si pas de quiz ou pas d'utilisateur connecté, rien
    if (!quiz || !user) return;

    // 1. Création partie (seulement si pas de pin)
    if (!pin) {
      socket.emit(
        "createGame",
        { quizId: quiz.id, mode, userId: user.id },
        ({ pin: createdPin, error }) => {
          if (error) {
            console.error("Erreur création partie:", error);
            router.replace(`/dashboard/${user?.role ?? ""}`);
            return;
          }
          setPin(createdPin);
        }
      );
    }

    // 2. Écoute permanente des sockets (même quand pin existe)
    const onUpdate = (list) => {
      console.log("updateParticipants:", list);
      setParticipants(list);
    };

    const onForceLeave = ({ reason }) => {
      console.log("Host received forceLeave:", reason);
      router.replace(`/dashboard/${user?.role ?? ""}`);
    };

    socket.on("updateParticipants", onUpdate);
    socket.on("forceLeave", onForceLeave);

    return () => {
      socket.off("updateParticipants", onUpdate);
      socket.off("forceLeave", onForceLeave);
    };
  }, [quiz, mode, user, pin, router]);




  const handleStart = () => {
    if (!pin) return;
    socket.emit("startGame", { pin });
    // stocker contexte hôte
    sessionStorage.setItem(
      "host_game",
      JSON.stringify({ quiz, pin, mode, isHost: true })
    );
    router.push(`/live/game?pin=${encodeURIComponent(pin)}&host=1`);
  };

  const joinUrl =
    (typeof window !== "undefined"
      ? window.location.origin
      : "http://localhost:3000") +
    `/live/join`;

  if (!quiz) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#603494] to-[#0a0b2e] text-white text-3xl">
        <p>{t("creating_game")}…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#603494] to-[#0a0b2e] text-white">
      <h1 className="text-4xl font-bold mb-6">{t("lobby_h1")}</h1>

      {pin ? (
        <>
          <div className="flex items-center justify-between w-[50%] mb-12">
            <div className="flex items-center justify-center bg-white text-black rounded-lg h-[100px]">
              <p className="p-2">
                {t("join_game_at")}{" "}
                <span className="font-bold">{joinUrl}</span>{" "}
                {t("or_with")} <span className="font-bold">{t("quizora_app")}</span>
              </p>
              <div className="bg-green-700 rounded-lg h-full">
                <h3 className="text-white m-[5px] pl-[10px]">{t("pin_game")}</h3>
                <p className="text-5xl font-bold tracking-widest text-white px-8 rounded-xl">
                  {pin}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center bg-white rounded-lg p-[5px] ml-2 w-[20%] h-[100px]">
              <QRCode value={joinUrl} className="w-full h-full" />
            </div>
          </div>

          <div className="flex items-center justify-center flex-wrap text-black rounded-lg border border-white p-4 min-h-[350px] w-[60%] mt-20 overflow-y-auto">
            {participants.length > 0 ? (
              <AnimatePresence>
                {participants.map((p) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-gray-900 font-semibold bg-white text-2xl flex items-center p-2 rounded-lg m-2"
                  >
                    {p.name}
                  </motion.div>
                ))}
              </AnimatePresence>
            ) : (
              <p className="text-white text-center text-xl">
                {t("waiting_participants")}…
              </p>
            )}
          </div>

          <button
            onClick={handleStart}
            disabled={participants.length < 3}
            className={`fixed right-6 mt-6 px-8 py-3 rounded-lg font-semibold ${
              participants.length < 3
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {t("start")}
          </button>

          <div className="fixed bottom-6 right-6 bg-black/30 p-4 rounded-lg">
            <h2 className="text-md flex items-center font-semibold">
              <i className="ri-group-line mr-2" />
              {t("participants")} ({participants.length})
            </h2>
          </div>

          <ReconnectModal
            visible={disconnected}
          />
          
        </>
      ) : (
        <p>⏳ {t("creating_game")}…</p>
      )}
    </div>
  );
}
