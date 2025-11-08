"use client";

// src/app/live/game/page.js
import { useEffect, useState, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Top3Podium from "@/components/Top3Podium";
import socket from "@/lib/socket";
import { useAuth } from "@/context/AuthContext";
import { useTranslation } from 'react-i18next';

  const themes = [
    { name: "Violet", primary: "#603494", background: "#F3E8FF", text: "#FFFFFF" },
    { name: "Bleu", primary: "#2563EB", background: "#EFF6FF", text: "#FFFFFF" },
    { name: "Vert", primary: "#059669", background: "#ECFDF5", text: "#FFFFFF" },
    { name: "Rouge", primary: "#DC2626", background: "#FECACA", text: "#FFFFFF" },
    { name: "Jaune", primary: "#F59E0B", background: "#FEF3C7", text: "#FFFFFF" },
  ];

export default function GamePage() {
  const { t } = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();

  const pin = searchParams.get("pin");
  const mode = searchParams.get("mode");
  const isHost = searchParams.get("host") === "true";

  const { user, isAuthenticated } = useAuth();

  const [screen, setScreen] = useState("waiting");
  const [countdown, setCountdown] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [questionType, setQuestionType] = useState("");
  const [questionShow, setQuestionShow] = useState("");
  const [timeRemaining, setTimeRemaining] = useState(null);
  const [answersCount, setAnswersCount] = useState(0);
  const [result, setResult] = useState(null);
  const [stats, setStats] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [displayedLeaderboard, setDisplayedLeaderboard] = useState([]);
  const [prevLeaderboard, setPrevLeaderboard] = useState([]);
  const [finalLeaderboard, setFinalLeaderboard] = useState([]);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [totalQuestions, setTotalQuestions] = useState(0);

  const beepRef = useRef(null);
  const startRef = useRef(null);


  const theme = themes[0];
  const answersConfig = [
    { color: "bg-blue-700", icon: "▼" },
    { color: "bg-red-700", icon: "◆" },
    { color: "bg-green-700", icon: "▲" },
    { color: "bg-yellow-700", icon: "◆" },
  ];

  // Redirections auth
  useEffect(() => {
    if (!isAuthenticated && isHost) router.push("/signin");
  }, [isAuthenticated, isHost, router]);

  useEffect(() => {
    if (isAuthenticated && isHost && !pin) {
      router.push(`/dashboard/${user.role}`);
    }
  }, [isAuthenticated, pin, isHost, user, router]);
  

  // Effets audio compte à rebours
  useEffect(() => {
    if (screen === "countdown") {
      if (countdown > 0 && beepRef.current) {
        beepRef.current.currentTime = 0;
        beepRef.current.play().catch(() => {});
      }
      if (countdown === 0 && startRef.current) {
        startRef.current.play().catch(() => {});
      }
    }
  }, [countdown, screen]);

  // Gestion des événements socket
  useEffect(() => {
    socket.on("countdown", ({ counter }) => {
      setScreen("countdown");
      setCountdown(counter);
    });

    socket.on("showQuestionType", ({ type }) => {
      setScreen("questionType");
      setQuestionType(type);
    });

    socket.on("QuestionCountDown", ({ showQuestionCount, question }) => {
      setScreen("questionShow");
      setQuestionShow({ ...question, showQuestionCount });
    });

    socket.on("showQuestion", ({ question, time }) => {
      setScreen("question");
      setCurrentQuestion({ ...question, time });
      setTimeRemaining(time);
      setAnswersCount(0);
    });

    socket.on("questionTimer", ({ remaining }) => setTimeRemaining(remaining));
    socket.on("answerReceived", ({ total }) => setAnswersCount(total));
    socket.on("showResult", (res) => {
      setScreen("result");
      setResult(res);
    });
    socket.on("showStats", (data) => {
      setScreen("stats");
      setStats(data);
    });
    socket.on("showLeaderboard", (data) => {
      if (!isHost) return;
      setScreen("leaderboard");
      setLeaderboard(data);
    });
    socket.on("timeUp", () => {
      if (!isHost) {
        setScreen("result");
        setResult({ isTimeout: true });
      }
    });
    socket.on("endGame", ({ leaderboard, totalQuestions }) => {
      setScreen("top3");
      setFinalLeaderboard(leaderboard);
      setTotalQuestions(totalQuestions);
    });

    return () => {
      socket.removeAllListeners();
    };
  }, [isHost]);

  useEffect(() => {
    socket.on("forceLeave", () => {
      router.push("/live/join");
    });

    return () => {
      socket.off("forceLeave");
    };
  }, []);


  // Gérer classement dynamique
  useEffect(() => {
    if (screen === "leaderboard" && leaderboard.length > 0) {
      setPrevLeaderboard(displayedLeaderboard);
      setTimeout(() => {
        setDisplayedLeaderboard((prev) => {
          const reordered = leaderboard.map(
            (newPlayer) => prev.find((p) => p.id === newPlayer.id) || newPlayer
          );
          return reordered;
        });
      }, 1000);
    }
  }, [leaderboard, screen]);

  // === Handlers ===
  const handleAnswer = (optionIndex) => {
    if (isHost) return;
    setScreen("waitingAnswer");
    socket.emit("answerQuestion", { pin, optionIndex });
  };

  const handleNext = () => {
    if (isHost) socket.emit("nextQuestion", { pin });
  };

  const handleNextLeaderboard = () => {
    if (isHost) socket.emit("showLeaderboard", { pin });
  };

  if (screen === "countdown") {
    return (
      <div className="flex items-center justify-center h-screen text-6xl font-bold text-white"
        style={{ backgroundColor: theme.primary }}>

          {/* Son du bip */}
        <audio ref={beepRef} src="/sounds/beep.mp3" preload="auto" />
        {/* Son du GO */}
        <audio ref={startRef} src="/sounds/go.mp3" preload="auto" />

        <div className="text-[15rem] text-white p-4">
          {countdown > 0 ? countdown : "GO!"}
        </div>
      </div>
    );
  }

  if (screen === "questionType") {
    return (
      <div className="flex flex-col items-center justify-center h-screen"
          style={{ backgroundColor: theme.primary }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          exit={{ scale: 0 }}
          className="flex items-center justify-center text-[14rem] font-bold text-white">
          <i className="ri-question-line mr-2"></i>
          {t(questionType)}
        </motion.div>
        {/* Barre de progression */}
        <div className="w-3/4 h-4 bg-white rounded-full overflow-hidden">
          <div className="h-full bg-yellow-400 animate-progress"></div>
        </div>
      </div>
    );
  }

  if (screen === "questionShow" && questionShow) {
    return (
      <QuestionScreen 
        screen={screen} 
        questionShow={questionShow.question} 
        theme={theme} 
      />
    )
    
  }

  if (screen === "question" && currentQuestion) {
    
    // ✅ Ajouter un toggle pour plusieurs réponses
    const toggleOption = (i) => {
      if (currentQuestion.limit?.includes("many_answers")) {
        setSelectedOptions((prev) =>
          prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
        );
      } else {
        handleAnswer(i); // en mode une seule réponse, clic direct
      }
    };

    // ✅ Soumettre les réponses multiples
    const handleSubmitMultiple = () => {
      if (selectedOptions.length > 0) {
        setScreen("waitingAnswer");
        socket.emit("answerQuestion", { pin, optionIndex: selectedOptions });
      }
    };

    return (
      <div
        className="flex flex-col items-center bg-gradient-to-br from-primary to-[#0a0b2e] justify-between h-screen relative p-8"
     
      >
        {/* Timer à gauche */}
        <div className="timerQuiz absolute left-6 top-[36%] p-4 text-white w-[6rem] h-[6rem] rounded-full flex items-center justify-center text-4xl font-bold">
          {timeRemaining}
        </div>

        {/* Nombre de réponses à droite */}
        {isHost && (
          <div className="absolute right-6 top-[36%] flex flex-col items-center text-white px-4 py-2 rounded-full text-sm">
            <span className="mb-1 rounded-full bg-black/40 text-white text-4xl w-20 h-20 p-4 flex items-center justify-center">
              {answersCount}
            </span>
            <span className="bg-black/40 text-white text-2xl px-2 py-1">
              Réponse{answersCount > 1 ? "s" : ""}
            </span>
          </div>
        )}
        
        {/* Question */}
        <h2 className="text-4xl font-bold bg-white p-4 text-gray-700">{currentQuestion.question}</h2>

        {/* Bouton envoyer si plusieurs réponses */}
        {currentQuestion.limit?.includes("many_answers") && selectedOptions.length > 0 && (
          <button
            onClick={handleSubmitMultiple}
            className="absolute right-6 top-[36%] mb-4 px-6 py-2 bg-green-600 text-white font-bold rounded-lg shadow-md"
          >
            {t("sendbtn")}
          </button>
        )}

        {/* Options */}
        <div className="grid grid-cols-2 gap-4 w-full">
          {currentQuestion.options.map((opt, i) => {
            const isMultiple = currentQuestion.limit?.includes("many_answers");
            const isSelected = isMultiple && selectedOptions.includes(i);

            return (
              answersConfig[i] && (
                <button
                  key={i}
                  disabled={isHost}
                  onClick={() => toggleOption(i)}
                  className={`relative p-2 rounded-lg h-[100px] font-semibold text-white
                    ${answersConfig[i].color}
                    ${isHost ? "cursor-not-allowed" : ""}
                    ${isSelected ? "ring-4 ring-yellow-300" : ""}
                  `}
                >
                  {answersConfig[i].icon} {t(opt)}
                  {isMultiple && isSelected && (
                    <i className="ri-check-line absolute top-1/3 right-4 text-2xl"></i>
                  )}
                </button>
              )
            );
          })}
        </div>

        {/* Bouton passer (hôte uniquement) */}
        {isHost && (
          <button
            onClick={handleNext}
            className="absolute top-6 right-20 translate-x-1/2 bg-white text-black px-4 py-2 rounded-lg font-semibold"
          >
            Passer
          </button>
        )}
      </div>
    );
  }

  if (screen === "waitingAnswer") {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-white"
          style={{ backgroundColor: theme.primary }}>
        <div className="loader w-20 h-20 border-4 border-t-4 border-gray-200 rounded-full animate-spin"></div>
        <p className="mt-4 text-lg">Réponse envoyée, en attente…</p>
      </div>
    );
  }

  if (screen === "result" && result) {
    const isMultiple = currentQuestion?.limit?.includes("many_answers");

    // 🔹 Nombre de bonnes réponses trouvées (pour multiple)
    let foundCount = 0;
    let totalCorrect = 0;
    let hasWrong = false;

    if (isMultiple && result.correctAnswers) {
      totalCorrect = result.correctAnswers.length;
      foundCount = result.optionIndex.filter((idx) =>
        result.correctAnswers.includes(idx)
      ).length;
      hasWrong = result.optionIndex.some((idx) => !result.correctAnswers.includes(idx));
    }

    return (
      <div className="flex flex-col items-center bg-gradient-to-br from-primary to-[#0a0b2e] justify-center h-screen text-white"
          >
        {result.isTimeout ? (
          <div className="flex flex-col items-center">
            <span className="bgtranparent flex items-center justify-center text-white bg-red-700 text-8xl w-[10rem] h-[10rem] text-center border-4 border-white p-4 rounded-full">✘</span>
            <span className="text-white text-4xl text-center p-4">⏰ Temps écoulé</span>
          </div>
        ) : isMultiple ? (
        <>
          {hasWrong ? (
            <>
              <div className="flex items-center justify-center text-white bg-red-700 text-8xl w-[10rem] h-[10rem] border-4 border-white rounded-full">
                ✘
              </div>
              <div className="text-white text-3xl text-center mt-4">Réponse incorrecte</div>
              <div className="text-green-300 text-2xl mt-4">
                 {foundCount}/{totalCorrect} réponses trouvées
              </div>
            </>
          ) : foundCount === totalCorrect ? (
            <>
              <div className="flex items-center justify-center text-white bg-green-700 text-8xl w-[10rem] h-[10rem] border-4 border-white rounded-full">
                <i className="ri-check-line"></i>
              </div>
              <div className="text-green-300 text-2xl mt-4">
                ✅ {foundCount}/{totalCorrect} réponses trouvées
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-center text-white bg-yellow-500 text-8xl w-[10rem] h-[10rem] border-4 border-white rounded-full">
                 {foundCount}/{totalCorrect}
              </div>
              <div className="text-yellow-300 text-2xl mt-4">
                {foundCount}/{totalCorrect} réponses trouvées
              </div>
            </>
          )}
        </>
        ) : result.isCorrect ? (
          <div className="flex items-center justify-center text-white w-[10rem] h-[10rem] text-8xl text-center border-4 border-white bg-green-700 rounded-full"><i className="ri-check-line"></i></div>
        ) : (
        <>
          <div className="bgtranparent flex items-center justify-center text-white bg-red-700 w-[10rem] h-[10rem] text-8xl border-4 border-white p-4 rounded-full">✘</div>
          <div className="text-white text-4xl text-center p-4">Mauvaise réponse</div>
        </>
        )}
        <p className="bgtranparent mt-4 text-xl font-bold text-white text-center p-4 rounded-md">{result.points} points</p>
        <p className="scorePlayer absolute bottom-6 left-6 mt-4 p-2 text-lg font-bold text-white ">Score total : {result.score ?? 0}</p>
      </div>
    );
  }

  if (screen === "stats" && stats) {

    if (!stats.question || !stats.stats) {
      return (
        <div className="flex items-center justify-center h-screen text-white bg-gradient-to-br from-primary to-[#0a0b2e] relative p-8">
          <p>Chargement des statistiques...</p>
        </div>
      );
    }

    const totalAnswers = stats.stats.reduce((acc, s) => acc + s.count, 0) || 1;

    return (
      <div
        className="flex flex-col items-center bg-gradient-to-br from-primary to-[#0a0b2e] justify-between h-screen relative p-8"
        
      >
        
        {/* Question */}
        <h2 className="text-4xl font-bold bg-white p-4 text-gray-700">{stats.question.question}</h2>

        {/* stats des reponses */}
        <div className="flex justify-center">
            {stats.question.options.map((opt, i) => {
              // 🔹 Gestion single + multiple choix
              const count = stats.stats.find(s => s.option === i)?.count || 0;
              const percentage = (count / totalAnswers) * 100; // proportion par rapport au total participants
              const barHeight = (percentage / 100) * 300; // max 300px

              return (
                answersConfig[i] && (
                  <div
                    key={i}
                    className="flex flex-col items-center justify-end w-20 font-semibold text-white"
                  >
                    {/* Barre avec animation */}
                    <AnimatedBar
                      targetHeight={barHeight}
                      color={answersConfig[i].color}
                      count={count}
                    />


                    {/* Label sous la barre */}
                    <span className="mt-2 text-white text-sm">
                      {percentage.toFixed(0)}%
                    </span>
                  </div>
                )
              );
            })}
        </div>

        {/* Options */}
        <div className="grid grid-cols-2 gap-4 w-full">
          {stats.question.options.map((opt, i) => {
            const isCorrect = stats.question.correct[i];
            return (
              answersConfig[i] && (
                <button 
                  key={i}
                  disabled={isHost}
                  className={`relative p-2 rounded-lg h-[100px] font-semibold text-white 
                    ${ answersConfig[i].color } 
                    ${isCorrect ? "ring-4 ring-green-400" : ""} 
                    ${isHost ? "cursor-not-allowed" : ""}
                  `}
                >
                  {answersConfig[i].icon} {t(opt)}
                  {isCorrect && (
                    <i className="ri-check-line absolute top-1/3 right-4 text-2xl"></i>
                  )}
                </button>
              )
            );
          })}
        </div>

        {/* Bouton suivant */}
          <button
            onClick={handleNextLeaderboard}
            className="absolute top-6 right-20 translate-x-1/2 bg-white text-black px-4 py-2 rounded-lg font-semibold"
          >
            Suivant
          </button>
      </div>
    );
  }

  if (screen === "leaderboard" && displayedLeaderboard.length > 0) {

    const topColors = ["#FFD700aa", "#C0C0C0aa", "#CD7F32aa"]; // Or, Argent, Bronze
    const topIcones = ["🥇", "🥈", "🥉"];

    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white"
        style={{ backgroundColor: theme.primary }}
      >
        <div className="w-[60%]">
            <h2 className="text-3xl font-bold mb-6 text-center bg-white p-4 text-gray-700">Classement</h2>
            <ul className="space-y-3 w-full">
              <AnimatePresence>
                {leaderboard.map((p, i) => {
                  const prevIndex = prevLeaderboard.findIndex((x) => x.id === p.id);
                  let movement = null;
                  if (prevIndex !== -1) {
                    if (prevIndex > i) movement = "up"; // il est monté
                    else if (prevIndex < i) movement = "down"; // il est descendu
                  }

                  // Déterminer couleur d’arrière-plan
                  const bgColor =
                    i < 3 ? topColors[i] : "#ffffff58"; // top 3 → couleur spéciale

                  const icon = i < 3 ? topIcones[i] : "";

                  return (
                    <motion.li
                      key={p.id}
                      layout
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className="text-xl flex justify-between items-center px-4 py-2 rounded"
                      style={{ backgroundColor: bgColor }}
                    >
                      <span>{icon}{i + 1}</span>
                      <span>{p.name}</span>
                      <span className="flex items-center space-x-2">
                        <span>{p.score} pts</span>
                        {movement === "up" && (
                          <i className="ri-arrow-up-line text-green-400 text-2xl"></i>
                        )}
                        {movement === "down" && (
                          <i className="ri-arrow-down-line text-red-400 text-2xl"></i>
                        )}
                      </span>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
        </div>
        
        <button onClick={handleNext} className="absolute top-6 right-20 translate-x-1/2 bg-white text-black font-semibold px-6 py-3 rounded-lg">
          Suivant
        </button>
      </div>
    );
  }

  if (screen === "top3" && finalLeaderboard.length > 0) {
    return (
      <Top3Podium 
        top3={finalLeaderboard.slice(0, 3)}   // ✅ utilise bien le classement final
        totalQuestions={totalQuestions}
        finalLeaderboard={finalLeaderboard} // par ex. ouvre le classement complet
        isHost={isHost}
        currentUserId={socket.id}
        onQuit={() => router.push(`/dashboard/${user.role}`)} // ou une redirection
      />
    )
  }


  return(
    <div className="flex items-center justify-center bg-[#603494] h-screen">
      <span className="loader"></span>
      <div className="text-2xl font-bold text-white ml-8">
        En attente...
      </div>
    </div>
  ) 
}


function QuestionScreen({ screen, questionShow, theme}) {
    const [displayedText, setDisplayedText] = useState("");
   
    useEffect(() => {
      if (screen === "questionShow" && questionShow) {
        setDisplayedText(""); // reset au démarrage

        let index = 0;
        const totalDuration = 3000; // 3s
        const step = totalDuration / questionShow.length; // durée par caractère

        const interval = setInterval(() => {
          index++;
          const newText = questionShow.slice(0, index);
          setDisplayedText(newText);

          if (index >= questionShow.length) {
            clearInterval(interval);
          }
        }, step);

        
        return () => {
          clearInterval(interval);
        };
      }
    }, [screen, questionShow]);

    return (
      <div
        className="flex items-center justify-center h-screen text-xxl font-bold text-white"
        style={{ backgroundColor: theme.primary }}
      >
        <h2 className="text-[4rem] text-center text-white p-4">{displayedText}</h2>
      </div>
    );

  }

function AnimatedBar({ targetHeight, color, count }) {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setHeight(targetHeight);
    }, 50); // petit délai pour déclencher l'animation
    return () => clearTimeout(timeout);
  }, [targetHeight]);

  return (
    <div
      className={`w-full flex items-end justify-center ${color}`}
      style={{
        height: `${height}px`,
        transition: "height 1s ease-in-out",
      }}
    >
      <span className="text-lg font-bold">{count}</span>
    </div>
  );
}
