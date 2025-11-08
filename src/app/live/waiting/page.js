"use client";

// src/app/live/waiting/page.js
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ReconnectModal from "@/components/ReconnectModal";
import HostDisconnectedModal from "@/components/HostDisconnectedModal";
import socket from "@/lib/socket";
import { useTranslation } from "react-i18next";

export default function WaitingParticipant() {
  const { t } = useTranslation();
  const router = useRouter();

  const [pin, setPin] = useState("");
  const [name, setName] = useState("");

  const [disconnected, setDisconnected] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const [hostDisconnected, setHostDisconnected] = useState(false);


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

  useEffect(() => {
    const onHostDisconnected = () => setHostDisconnected(true);
    const onHostReconnected = () => setHostDisconnected(false);

    socket.on("hostDisconnected", onHostDisconnected);
    socket.on("hostReconnected", onHostReconnected);

    return () => {
      socket.off("hostDisconnected", onHostDisconnected);
      socket.off("hostReconnected", onHostReconnected);
    };
  }, []);



  // Récupération PIN et pseudo déposés par /live/join
  useEffect(() => {
    const stored = sessionStorage.getItem("player_info");
    if (!stored) {
      router.replace("/live/join");
      return;
    }

    const parsed = JSON.parse(stored);
    setPin(parsed.pin);
    setName(parsed.name);

    if (!parsed.pin || !parsed.name) router.replace("/live/join");
  }, [router]);


  // Démarrage de partie
  useEffect(() => {
    if (!pin || !name) return;

    const onGameStarted = ({ quiz, mode }) => {
      sessionStorage.setItem(
        "game_ctx",
        JSON.stringify({ pin, name, quiz, mode, isHost: false })
      );
      router.push("/live/game");
    };

    socket.on("gameStarted", onGameStarted);
    return () => socket.off("gameStarted", onGameStarted);
  }, [pin, name, router]);

  // Fin de partie par l’hôte
  // écoute forceLeave
  useEffect(() => {
    const onForceLeave = (payload) => {
      console.log("Received forceLeave:", payload);
      router.replace("/live/join");
    };

    socket.on("forceLeave", onForceLeave);

    return () => {
      socket.off("forceLeave", onForceLeave);
    };
  }, [router]);

  // fallback : vérifier l'existence de la game toutes les 5s
  useEffect(() => {
    if (!pin) return;
    let mounted = true;

    const check = () => {
      socket.timeout(2000).emit("checkGame", { pin }, (err, res) => {
        // Si err non null => room absente ou timeout
        if (!mounted) return;
        if (err || res?.error) {
          console.log("checkGame failed or room gone -> redirect", err, res);
          router.replace("/live/join");
        } else {
          // room toujours présente
        }
      });
    };

    // appel initial + intervalle
    check();
    const id = setInterval(check, 5000);

    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, [pin, router]);



  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#603494] text-white text-center">
      <div className="mb-6">
        <i className="ri-hourglass-line text-6xl text-yellow-400 animate-pulse"></i>
      </div>
      <h1 className="text-3xl font-bold mb-2">{t("waiting")}...</h1>
      <p className="text-lg text-gray-200 mb-6">
        {t("morning")} <span className="font-semibold">{name}</span>, {t("waiting_text")} 🎮
      </p>

      <div className="flex items-center space-x-2 animate-bounce">
        <div className="w-3 h-3 bg-white rounded-full"></div>
        <div className="w-3 h-3 bg-white/70 rounded-full"></div>
        <div className="w-3 h-3 bg-white/50 rounded-full"></div>
      </div>

      <ReconnectModal visible={disconnected} />
      <HostDisconnectedModal visible={hostDisconnected} />

    </div>
  );
}
