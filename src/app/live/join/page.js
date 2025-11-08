"use client";
// src/app/live/join/page.js

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import socket from "@/lib/socket"; // ajuste le chemin si besoin

export default function JoinGame() {
  const { t, i18n } = useTranslation();
  const router = useRouter();

  const [step, setStep] = useState(1); // 1 = PIN, 2 = pseudo
  const [pinCode, setPinCode] = useState("");
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      socket.off("checkGame");
      socket.off("joinGame");
      socket.off("showQuestion");
    };
  }, []);

  useEffect(() => {
    const pinFromUrl = searchParams.get("pin");
    if (pinFromUrl && pinFromUrl.length === 6) {
      setPinCode(pinFromUrl);

      // Vérifier automatiquement le PIN
      socket.emit("checkGame", { pin: pinFromUrl }, (res) => {
        if (res?.error) {
          setError(res.error);
        } else {
          setError("");
          setStep(2);
        }
      });
    }
  }, [searchParams]);


  // Étape 1 : Vérifier le PIN
  const handlePinSubmit = () => {
    socket.emit("checkGame", { pin: pinCode }, (res) => {
      if (res?.error) {
        setError(res.error);
      } else {
        setError("");
        setStep(2);
      }
    });
  };

  // Étape 2 : Envoyer le pseudo
  const handleJoin = () => {
    socket.emit("joinGame", { pin: pinCode, name }, (res) => {
      if (res?.error) {
        setError(res.error);
        return;
      }
      setError("");

      // on attend un éventuel showQuestion juste après le join
      let redirected = false;

      socket.once("showQuestion", ({ question, time }) => {
        redirected = true;
        // stocker le contexte pour la page suivante
        sessionStorage.setItem(
          "game_resume",
          JSON.stringify({ question, time })
        );
        sessionStorage.setItem(
          "player_info",
          JSON.stringify({ pin: pinCode, name, isHost: false })
        );
        console.log("Player info:", sessionStorage.getItem("player_info"));
        router.push(`/live/game?pin=${encodeURIComponent(pinCode)}`);
      });

      // si aucune question reçue rapidement → aller sur l’écran d’attente
      setTimeout(() => {
        if (!redirected) {
          sessionStorage.setItem(
            "player_info",
            JSON.stringify({ pin: pinCode, name, isHost: false })
          );
          router.push(`/live/waiting?pin=${encodeURIComponent(pinCode)}`);
        }
      }, 1000);
    });
  };

  return (
    <div className="min-h-screen bg-[#603494] h-screen overflow-y-auto">
      <div className="absolute top-4 right-8 z-50">
        <select
          className="flex items-center text-gray-700 space-x-2 px-3 py-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg hover:bg-white transition-all duration-300 cursor-pointer"
          onChange={(e) => {
            i18n.changeLanguage(e.target.value);
            localStorage.setItem("lang", e.target.value);
          }}
          defaultValue={i18n.language}
        >
          <option value="fr">
            🇫🇷 Français
          </option>
          <option value="en">
            🇺🇸 English
          </option>
          <option value="es">
            🇪🇸 Español
          </option>
        </select>
      </div>

      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg w-full">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            {step === 1 && (
              <>
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-key-line text-3xl text-blue-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    {t("joinh1")}
                  </h2>
                  <p className="mt-2 text-gray-600">{t("joinp1")}</p>
                </div>

                {error && (
                  <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-700 text-sm font-medium">
                    {error}
                  </div>
                )}

                <input
                  type="text"
                  placeholder="123456"
                  maxLength={6}
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  className="w-full px-6 py-4 text-center text-3xl text-gray-900 font-bold tracking-widest border-2 border-gray-400 rounded-xl focus:ring-4 focus:ring-blue-500 focus:border-blue-500"
                />

                <button
                  onClick={handlePinSubmit}
                  disabled={pinCode.length !== 6}
                  className={`mt-6 w-full px-6 py-4 text-lg font-bold rounded-xl transition-all ${
                    pinCode.length === 6
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-gray-300 text-gray-500"
                  }`}
                >
                  {t("joinbutton")}
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="text-3xl font-bold text-center mb-6 text-gray-900">
                  {t("pseudo")}
                </h2>
                <p className="text-center text-gray-600 mb-6">
                  {t("joinp2")}
                </p>

                {error && (
                  <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-700 text-sm font-medium">
                    {error}
                  </div>
                )}

                <input
                  type="text"
                  placeholder="Votre pseudo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-6 py-4 text-xl text-gray-900 border-2 border-primary rounded-xl focus:border-blue-500"
                />

                <button
                  onClick={handleJoin}
                  disabled={name.trim().length < 3}
                  className={`mt-6 w-full px-6 py-4 text-lg font-bold rounded-xl transition-all ${
                    name.trim().length >= 3
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-gray-300 text-gray-500"
                  }`}
                >
                  {t("join")}
                </button>
              </>
            )}
          </div>

          <div className="mt-8 flex justify-center">
            <div className="flex items-center space-x-4">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <div className="w-8 h-1 bg-gray-300 rounded-full" />
              <div className="w-3 h-3 rounded-full bg-gray-300" />
            </div>
          </div>

          <div className="mt-8 bg-gray-50 rounded-xl p-6">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
              <i className="ri-lightbulb-line text-yellow-500 mr-2" />
              {t("advice")}
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start">
                <i className="ri-check-line text-green-500 mr-2 mt-0.5" />
                {t("advice1")}
              </li>
              <li className="flex items-start">
                <i className="ri-check-line text-green-500 mr-2 mt-0.5" />
                {t("advice2")}
              </li>
              <li className="flex items-start">
                <i className="ri-check-line text-green-500 mr-2 mt-0.5" />
                {t("advice3")}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
