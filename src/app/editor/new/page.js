"use client";

// src/pages/Editor.jsx

import { useCallback, useEffect, useRef, useState, useMemo } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext.jsx";
import { ChevronDown } from "lucide-react";
import { useTranslation } from 'react-i18next'
import QuizContent from "@/components/QuizContent.jsx";
import TrueFalseContent from "@/components/TrueFalseContent.jsx";
import Toast from "@/components/Toast.jsx";
import { motion } from "framer-motion";
import Shepherd from "shepherd.js";



export default function Editor() {

  const { id } = useParams();
  const { t } = useTranslation()
  const tourRef = useRef(null);

  const [limits, setLimits] = useState(null);
  const [blocked, setBlocked] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const navigate = useRouter();
  const [toast, setToast] = useState(null);
  const [plan, setPlan] = useState(null);
  const [showQuitConfirm, setShowQuitConfirm] = useState(false);

  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [title, setTitle] = useState("");
  //const [selectedTheme, setSelectedTheme] = useState(themes[0]);
  //const [showThemePanel, setShowThemePanel] = useState(false);
  const [draftId, setDraftId] = useState(null);

  const [selectedType, setSelectedType] = useState({
    label: "MCQ",
    icon: "ri-question-answer-line",
  });

  const DEFAULT_QUIZ_QUESTION =  {
    type: t("MCQ"),
    question: "",
    options: ["", "", "", ""],
    correct: [false, false, false, false],
    time: "20",
    limit: t("one_answer"),
  };

  // Menus latéraux
  const [showMenu, setShowMenu] = useState(false);
  const [showTimeMenu, setShowTimeMenu] = useState(false);
  const [showLimitMenu, setShowLimitMenu] = useState(false);

  const current = questions[currentQuestionIndex];

  // Autosave ref
  const debounce = useRef(null);

  // === HANDLERS ===

  const updateQuestionField = (field, value, resetFields = null) => {
    const updated = [...questions];
    updated[currentQuestionIndex] = {
      ...updated[currentQuestionIndex],
      [field]: value,
      ...(resetFields || {}),
    };
    setQuestions(updated);
  };

  const addNewQuestion = (typeLabel = "MCQ") => {
    const newQ =
      typeLabel === "True/False"
        ? {
            type: "True/False",
            question: "",
            options: ["true", "false"],
            correct: [false, false],
            time: "20",
            limit: "one_answer",
          }
        : { ...DEFAULT_QUIZ_QUESTION };

    setQuestions((prev) => [...prev, newQ]);
    setCurrentQuestionIndex(questions.length);
    setSelectedType({
      label: typeLabel,
      icon: typeLabel === "True/False" ? "ri-t-checkbox-line" : "ri-question-answer-line",
    });
  };

  useEffect(() => {
    if (current) {
      setSelectedType({
        label: current.type || "MCQ",
        icon: current.type === "True/False" ? "ri-t-checkbox-line" : "ri-question-answer-line",
      });
    }
  }, [currentQuestionIndex, questions]);


  const handleSave = async () => {
    if (title.trim().length === 0) {
      showToast(t("title_required"), "error");
      return;
    }

    try {
      const token = localStorage.getItem("access");
      const user = JSON.parse(localStorage.getItem("user"));

      if (id) {
        // ✅ Mode édition → PUT /quiz/:id
        await axios.put(
          `http://localhost:4000/quiz/${id}`,
          { title, theme: "#ffffff", questions },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        showToast(t("quiz_updated"), "success");
      } else {
        // ✅ Mode création → flux draft + publish
        let idToPublish = draftId;

        if (!idToPublish) {
          const res = await axios.post(
            "http://localhost:4000/quiz/draft",
            { title, theme: "#ffffff" , questions },
            { headers: { Authorization: `Bearer ${token}` } }
          );
          idToPublish = res.data.id;
          setDraftId(res.data.id);
        }

        await axios.put(
          `http://localhost:4000/quiz/draft/publish/${idToPublish}`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );

        showToast(t("quiz_created"), "success");
      }

      // ⏱️ Redirection après succès
      setTimeout(() => {
        localStorage.removeItem("quizDraft");
        navigate.replace(`/dashboard/${user.role}`);
      }, 2000);

    } catch (err) {
      console.error("Erreur sauvegarde/modification:", err);
      showToast(t("save_error"), "error");
    }
  };


  const renderContent = () => {
    const current = questions[currentQuestionIndex];
    if (!current) {
      return (
        <div className="text-white text-xl font-semibold">
          {t("no_questions")}
        </div>
      );
    }

    const setQuestion = (updated) => {
      const list = [...questions];
      list[currentQuestionIndex] = updated;
      setQuestions(list);
    };

    // ⚡ Si type est null/undefined → forcer Quiz
    const type = current.type || "MCQ";

    switch (type) {
      case "MCQ":
        return <QuizContent question={current} setQuestion={setQuestion} />;
      case "True/False":
        return <TrueFalseContent question={current} setQuestion={setQuestion} />;
      default:
        return <QuizContent question={current} setQuestion={setQuestion} />;
    }
  };


    const handleSelectType = (type) => {
        const normalizedType = type.label === t("true_or_false") ? t("True/False") : type.label;

        setSelectedType({ ...type, label: normalizedType });

        const resetFields =
        normalizedType === "True/False"
            ? { options: ["True", "False"], correct: [false, false], limit: "one_answer" }
            : { options: ["", "", "", ""], correct: [false, false, false, false], limit: "one_answer" };

        updateQuestionField("type", normalizedType, resetFields);
        setShowMenu(false);
    };

    const handleTimeSelect = (time) => {
      updateQuestionField("time", time.label);
      setShowTimeMenu(false);
    };

    const handleLimitSelect = (limit) => {
        updateQuestionField("limit", limit.label);
        setShowLimitMenu(false);
    };

    const autosaveQuiz = useCallback(async () => {
        try {
          const res = await axios.post(
            "http://localhost:4000/quiz/draft",
            {
              title,
              theme: "#ffffff",
              questions,
            },
            {
              headers: { Authorization: `Bearer ${localStorage.getItem("access")}` },
            }
          );
          setDraftId(res.data.id);
          console.log("Sauvegarde automatique envoyée");
        } catch (err) {
          console.error("Erreur sauvegarde brouillon:", err);
        }
    }, [title, questions]);

    const showToast = (message, type = "success") => {
      setToast({ message, type });

      // Masquer automatiquement après 3s
      setTimeout(() => {
        setToast(null);
      }, 3000);
    };

    useEffect(() => {
        const fetchPlan = async () => {
          try {
            const token = localStorage.getItem("access");
            const res = await axios.get("http://localhost:4000/subscription/limits", {
              headers: { Authorization: `Bearer ${token}` },
            });
            setPlan(res.data.plan);
          } catch (err) {
            console.error("❌ Erreur récupération plan:", err);
          }
        };
    
        fetchPlan();
      }, []);


    useEffect(() => {
      const fetchLimits = async () => {
        try {
          const token = localStorage.getItem("access");
          const res = await axios.get("http://localhost:4000/subscription/limits", {
            headers: { Authorization: `Bearer ${token}` },
          });

          setLimits(res.data);

          if (res.data.remainingQuizzes <= 0) {
            setBlocked(true);
          }
        } catch (err) {
          console.error("Erreur récupération des limites:", err);
        }
      };

      fetchLimits();
    }, []);

    useEffect(() => {
      const fetchQuiz = async () => {
        if (!id) return; // pas d'id -> mode création

        try {
          const token = localStorage.getItem("access");
          const res = await axios.get(`http://localhost:4000/quiz/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });

          const quiz = res.data;
          setTitle(quiz.title);

          setQuestions(quiz.questions || [DEFAULT_QUIZ_QUESTION]);
          setDraftId(quiz.id); // 🔹 important pour le save
          
        } catch (err) {
          console.error("Erreur chargement quiz:", err);
          showToast("Impossible de charger le quiz", "error");
        }
      };

      fetchQuiz();
    }, [id]);

    // 🔹 Vérifier auth
    useEffect(() => {
      if (!isAuthenticated) {
        navigate.replace("/signin", { replace: true });
      }
    }, [isAuthenticated, navigate]);

      // 🔹 Charger depuis localStorage si brouillon existe
    useEffect(() => {
      const saved = localStorage.getItem("quizDraft");
      if (saved) {
        const parsed = JSON.parse(saved);

        // Toujours au moins une question
        if (!parsed.questions || parsed.questions.length === 0) {
          setQuestions([DEFAULT_QUIZ_QUESTION]);
        } else {
          // ⚡ Normalise la première question si pas de type
          const normalized = parsed.questions.map((q, i) =>
            !q.type ? { ...q, type: "MCQ" } : q
          );
          setQuestions(normalized);
        }

        setTitle(parsed.title || "");
      } else {
        // Init avec une question Quiz par défaut
        setQuestions([DEFAULT_QUIZ_QUESTION]);
      }
    }, []);


    // 🔹 Autosave dans localStorage
    useEffect(() => {
      if (debounce.current) clearTimeout(debounce.current);
      debounce.current = setTimeout(() => {
        localStorage.setItem("quizDraft", JSON.stringify({ title, questions }));
      }, 500);
      return () => clearTimeout(debounce.current);
    }, [title, questions]);


    useEffect(() => {
      if (!isAuthenticated) return;
      const handler = setTimeout(() => {
        autosaveQuiz();
      }, 1500); // ⏱️ délai avant enregistrement

      return () => clearTimeout(handler);
    }, [title, questions, autosaveQuiz, isAuthenticated]);

    // 🔹 Supprimer la question courante
    const handleDeleteQuestion = () => {
      if (questions.length <= 1) {
        showToast("⚠️ Vous devez avoir au moins une question.");
        return;
      }

      const updated = questions.filter((_, i) => i !== currentQuestionIndex);
      setQuestions(updated);

      // repositionner l'index (éviter un index invalide)
      setCurrentQuestionIndex((prev) =>
        prev >= updated.length ? updated.length - 1 : prev
      );
      showToast("🗑️ Question supprimée.");
    };

      // étapes du tutoriel
      const steps = useMemo(() => [
        {
          id: "step-1",
          text: t('etour.step1'),
          attachTo: { element: "header", on: "bottom" },
          buttons: [
            {
              text: t('next'),
              action: () => tourRef.current.next(),
            },
          ],
        },
        {
          id: "step-2",
          text: t('etour.step2'),
          attachTo: { element: ".title-bar", on: "bottom" },
          buttons: [
            {
              text: t('previous'),
              action: () => tourRef.current.back(),
            },
            {
              text: t('next'),
              action: () => tourRef.current.next(),
            },
          ],
        },
        {
          id: "step-3",
          text: t('etour.step3'),
          attachTo: { element: ".preview-btn", on: "bottom" },
          buttons: [
            {
              text: t('previous'),
              action: () => tourRef.current.back(),
            },
            {
              text: t('next'),
              action: () => tourRef.current.next(),
            },
          ],
        },
        {
          id: "step-4",
          text: t('etour.step4'),
          attachTo: { element: ".quit-btn", on: "bottom" },
          buttons: [
            {
              text: t('previous'),
              action: () => tourRef.current.back(),
            },
            {
              text: t('next'),
              action: () => tourRef.current.next(),
            },
          ],
        },
        {
          id: "step-5",
          text: t('etour.step5'),
          attachTo: { element: ".save-btn", on: "bottom" },
          buttons: [
            {
              text: t('previous'),
              action: () => tourRef.current.back(),
            },
            {
              text: t('next'),
              action: () => tourRef.current.next(),
            },
          ],
        },
        {
          id: "step-6",
          text: t('etour.step6'),
          attachTo: { element: ".left-side-bar", on: "left" },
          buttons: [
            {
              text: t('previous'),
              action: () => tourRef.current.back(),
            },
            {
              text: t('next'),
              action: () => tourRef.current.next(),
            },
          ],
        },
        {
          id: "step-7",
          text: t('etour.step7'),
          attachTo: { element: ".right-side-bar", on: "right" },
          buttons: [
            {
              text: t('previous'),
              action: () => tourRef.current.back(),
            },
            {
              text: t('next'),
              action: () => tourRef.current.next(),
            },
          ],
        },
        {
          id: "step-8",
          text: t('etour.step8'),
          attachTo: { element: ".question-type-select", on: "bottom" },
          buttons: [
            {
              text: t('previous'),
              action: () => tourRef.current.back(),
            },
            {
              text: t('next'),
              action: () => tourRef.current.next(),
            },
          ],
        },
        {
          id: "step-9",
          text: t('etour.step9'),
          attachTo: { element: ".time-select-opt", on: "bottom" },
          buttons: [
            {
              text: t('previous'),
              action: () => tourRef.current.back(),
            },
            {
              text: t('next'),
              action: () => tourRef.current.next(),
            },
          ],
        },
        {
          id: "step-10",
          text: t('etour.step10'),
          attachTo: { element: ".delete-btn", on: "top" },
          buttons: [
            {
              text: t('previous'),
              action: () => tourRef.current.back(),
            },
            {
              text: t('next'),
              action: () => tourRef.current.next(),
            },
          ],
        },
        {
          id: "step-11",
          text: t('etour.step11'),
          attachTo: { element: ".editor-zone", on: "left" },
          buttons: [
            {
              text: t('previous'),
              action: () => tourRef.current.back(),
            },
            {
              text: t('close'),
              action: handleMarkTour,
            },
          ],
        },
      ]);
    
      function handleMarkTour() {
          localStorage.setItem("hasSeenEditorTour", "true");
          tourRef.current.next();
      }
    
      useEffect(() => {
        const etour = new Shepherd.Tour({
          defaultStepOptions: {
            cancelIcon: { enabled: true },
            scrollTo: { behavior: "smooth", block: "center" },
            classes: "bg-white text-black shadow-lg rounded-lg",
          },
          useModalOverlay: true,
        });
    
        steps.forEach((step) => etour.addStep(step));
        tourRef.current = etour;
    
        const hasSeenTour = localStorage.getItem("hasSeenEditorTour");
        if (!hasSeenTour) {
          etour.start();
        }
      }, []);
    
      const startTourManually = () => {
        if (tourRef.current) {
          tourRef.current.show("step-1"); // démarre directement à l’étape 1
        }
      };

    /*
    const handleDuplicateQuestion = () => {
      const currentQ = questions[currentQuestionIndex];
      if (!currentQ) return;

      // clone profond pour éviter de garder les mêmes références
      const cloned = JSON.parse(JSON.stringify(currentQ));

      const updated = [
        ...questions.slice(0, currentQuestionIndex + 1),
        cloned,
        ...questions.slice(currentQuestionIndex + 1),
      ];

      setQuestions(updated);
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      showToast("📑 Question dupliquée.");
    };*/

  if (blocked) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-red-600 mb-4">
          🚫 {t("limite_abo")}
        </h2>
        <p className="text-gray-600 mb-6">
          {t("limite_abo_text")} {limits.maxQuizzes} {t("quizzes")}.
        </p>
        <div>
          <button onClick={() => navigate.replace(`/dashboard/${user.role}`)} className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-purple-700 mr-4">
            {t("dashboard")}
          </button>
          <button
            onClick={() => navigate.replace("/pricing")}
            className="bg-[#603494] text-white px-6 py-3 rounded-lg hover:bg-purple-700"
          >
            {t("see_pricing")}
          </button>
        </div>
        
      </div>
    );
  }else{
      return (
        <div
          className="h-screen w-full bg-gradient-to-br from-purple-100 to-blue-50 overflow-y-auto h-screen relative"
        >
          {/* Header */}
          <header className="bg-white fixed w-full flex justify-between z-20 items-center py-2 px-20 shadow-lg">
            <img src="/logo.png" alt="logo quizora" width={100} />
            <div className="flex items-center">
              <div className="title-bar flex items-center px-4 py-2 mr-4 border border-gray-400 rounded-md">
                <input
                  className="text-gray-600 mr-12 focus:outline-none border-none py-2"
                  type="text"
                  placeholder={t("quiz_title")}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <h3 className="text-gray-600">
                <i className="ri-check-line mr-2"></i>
                {t("save_draft")}
              </h3>
            </div>
            <div className="flex items-center">
              {/*  
              {plan === "Basique" && (
                <button
                  onClick={() => window.location.href = "/pricing"}
                  className="flex items-center text-[#603494]"
                >
                  <i className="ri-shield-star-line text-2xl mr-2"></i>
                  <span className="font-medium">Passer au Premium</span>
                </button>
              )}
              <button
                onClick={() => setShowThemePanel(!showThemePanel)}
                className="flex items-center ml-4 px-4 py-2 rounded-md"
                style={{ backgroundColor: selectedTheme.primary, color: "#fff" }}
              >
                <i className="ri-palette-line text-white text-xl mr-2"></i>
                Thèmes
              </button>
              {showThemePanel && (
                <div className="absolute top-20 right-20 z-50 bg-white rounded-xl shadow-xl p-6 w-96 border">
                  <h3 className="text-lg font-bold mb-4 text-gray-800">Choisissez un thème</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {themes.map((theme, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedTheme(theme)}
                        className={`rounded-lg p-4 flex items-center border-2 ${
                          selectedTheme.name === theme.name ? "border-blue-600" : "border-gray-200"
                        }`}
                        style={{ backgroundColor: theme.background, color: theme.primary }}
                      >
                        <div className="w-6 h-6 rounded-full mr-4" style={{ backgroundColor: theme.primary }}></div>
                        <div className="font-bold">{theme.name}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              */}
              <button 
                onClick={() => {navigate.replace("/preview", { state: { quiz: { title, questions } } })}}
                className="preview-btn ml-4 bg-gray-200 text-gray-600 px-4 py-2 rounded-md"
              >{t("preview")}</button>
              <button 
                onClick={() => setShowQuitConfirm(true)}
                className="quit-btn ml-4 bg-gray-200 text-gray-600 px-4 py-2 rounded-md">
                {t("quit")}
              </button>
              <button
                  onClick={handleSave}
                  className="save-btn flex items-center ml-4 bg-blue-600 text-white hover:bg-blue-700 py-2 px-4 rounded-md"
                >
                  {t("save")}
              </button>
            </div>
          </header>

          {/* Body */}
          <div className="flex h-screen">
            {/* Sidebar gauche */}
            <div className="left-side-bar w-1/6 h-screen bg-white flex flex-col items-center shadow-lg pt-20 relative">
              <div className="mb-4 p-3 max-h-[85%] w-full overflow-y-auto">
                {questions.map((q, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentQuestionIndex(index)}
                    className={`border w-full rounded-md p-2 mb-2 flex flex-col items-center ${
                      index === currentQuestionIndex ? "bg-purple-100 border-purple-500" : ""
                    }`}
                  >
                    <h2 className="text-gray-600 text-sm">
                      {index + 1} - {t(q.type)}
                    </h2>
                  </button>
                ))}
              </div>
              <div className="p-3 mt-4">
                <button
                  className="bg-blue-600 w-full text-white hover:bg-blue-800 rounded-md p-2"
                  onClick={() => addNewQuestion(t("MCQ"))}
                >
                  {t("add_question")}
                </button>
              </div>
              <button
                onClick={startTourManually}
                className="absolute bottom-5 bg-gray-200 mx-2 rounded-md flex items-center text-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-300"
              >
                <i className="ri-guide-line text-lg text-gray-500"></i>
                <span>{t("launch_tour")}</span>
              </button>
            </div>

            {/* Centre */}
            <div className="w-5/6 flex justify-between h-screen bg-gradient-to-br from-primary to-[#0a0b2e]">
              <div className="editor-zone w-3/4 h-screen overflow-y-auto pt-20 mx-6 flex justify-center items-center">
                {renderContent()}
              </div>

              {/* Sidebar droite */}
              <div className="right-side-bar w-1/4 h-screen bg-white pt-20 overflow-y-auto">
                  <div className="w-full h-full bg-white border-l border-gray-200 shadow-lg p-4 flex flex-col justify-between">
                      <div>
                        {/* Type de question */}
                        <div className="question-type-select mb-6">
                          <label className="text-lg font-semibold flex items-center text-gray-700 gap-2 mb-2">
                            <i className="ri-shape-2-line text-md text-gray-700"></i> {t("question_type")}
                          </label>
                          <button
                            onClick={() => setShowMenu((s) => !s)}
                            className="w-full flex items-center justify-between border text-gray-600 rounded-lg px-3 py-2 hover:border-purple-500 transition"
                          >
                            <span className="flex items-center gap-2">
                              <i className={selectedType.icon}></i> {t(selectedType.label)}
                            </span>
                            <ChevronDown className="w-4 h-4 text-gray-500" />
                          </button>
                          {showMenu && <QuestionTypeMenu onSelect={handleSelectType} allowedTypes={limits?.allowedTypes || [t("MCQ"), t("True/False")]} t={t} />}
                        </div>

                        {/* Temps */}
                        <div className="time-select-opt mb-6">
                          <label className="text-lg font-semibold flex text-gray-700 items-center gap-2 mb-2">
                            <i className="ri-time-line text-md"></i> {t("time_limit")}
                          </label>
                          <button
                            onClick={() => setShowTimeMenu((s) => !s)}
                            className="w-full flex items-center justify-between border text-gray-600 rounded-lg px-3 py-2 hover:border-purple-500 transition"
                          >
                            <span>{current?.time || "20"} {t("seconds")}</span>
                            <ChevronDown className="w-4 h-4 text-gray-500" />
                          </button>
                          {showTimeMenu && <QuestionTimeMenu onSelect={handleTimeSelect} t={t} />}
                        </div>

                        {/* Limite (cachée pour Vrai/Faux) */}
                        {selectedType.label !== "True/False" && (
                          <div className="mb-6">
                            <label className="text-sm font-semibold flex text-gray-700 items-center gap-2 mb-2">
                              <i className="ri-checkbox-multiple-line"></i> {t("answer_limit")}
                            </label>
                            <button
                              className="w-full flex items-center justify-between border text-gray-600 rounded-lg px-3 py-2 hover:border-purple-500 transition"
                            >
                              <span>{t(current?.limit) || t("one_answer")}</span>
                            </button>
                            {showLimitMenu && <QuestionLimitMenu onSelect={handleLimitSelect} t={t} />}
                          </div>
                        )}
                      </div>

                      <div className="flex gap-3">
                        <button 
                          onClick={handleDeleteQuestion}
                          className="delete-btn flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300">
                          {t("delete_question")}
                        </button>
                        {/* <button 
                          onClick={handleDuplicateQuestion}
                          className="flex-1 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900">
                          Dupliquer
                        </button>*/}
                      </div>
                  </div>
              </div>
            </div>
          </div>
          {showQuitConfirm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <motion.div 
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="bg-white rounded-lg shadow-lg p-6 w-[400px] text-center">
                <h2 className="text-xl font-bold mb-4 text-gray-800">{t("quit_editor")}</h2>
                <p className="text-gray-600 mb-6">
                  {t("quit_editor_message")}
                </p>
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => {
                      setShowQuitConfirm(false);
                      navigate.replace(`/dashboard/${user.role}`); // ✅ garde le brouillon
                    }}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    {t("continue_save")}
                  </button>
                  <button
                    onClick={() => {
                      localStorage.removeItem("quizDraft"); // ❌ supprime le brouillon
                      setShowQuitConfirm(false);
                      navigate.replace(`/dashboard/${user.role}`);
                    }}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    {t("remove")}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
          
          {toast && (
            <Toast
              message={toast.message}
              type={toast.type}
              onClose={() => setToast(null)}
            />
          )}
        </div>
      );
  }


}

// Constantes
const themes = [
  { name: "Violet", primary: "#603494", background: "#F3E8FF", text: "#FFFFFF" },
  { name: "Bleu", primary: "#2563EB", background: "#EFF6FF", text: "#FFFFFF" },
  { name: "Vert", primary: "#059669", background: "#ECFDF5", text: "#FFFFFF" },
  { name: "Rouge", primary: "#DC2626", background: "#fec7c7bf", text: "#FFFFFF" },
  { name: "Jaune", primary: "#F59E0B", background: "#FEF3C7", text: "#FFFFFF" },
];


function QuestionTypeMenu({ onSelect, allowedTypes, t }) {
  const items = [
    { label: "MCQ", icon: "ri-question-answer-line" },
    { label: "True/False", icon: "ri-t-checkbox-line" },
    { label: "Puzzle", icon: "ri-puzzle-line" },
    { label: "Cloud", icon: "ri-cloud-line" },
    { label: "Survey", icon: "ri-bar-chart-line" },
    // autres types à venir...
  ];
  return (
    <div className="grid:grid-cols-2 grid-cols-2 mt-2 border rounded-lg shadow-lg bg-white">
      {items.map((it) => {
        const disabled = !allowedTypes.includes(it.label);
        return (
          <button
            key={t(it.label)}
            onClick={() => !disabled && onSelect(it)}
            disabled={disabled}
            className={`w-[45%] px-3 py-2 m-1 border text-left ${
              disabled
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "hover:bg-gray-100 text-gray-600"
            }`}
          >
            <i className={it.icon}></i> {t(it.label)}
          </button>
        );
      })}
    </div>
  );
}


function QuestionTimeMenu({ onSelect, t }) {
  const items = [
    { label: "10" },
    { label: "20" },
    { label: "30" },
    { label: "60" },
    { label: "120" },
  ];
  return (
    <div className="mt-2 border rounded-lg shadow-lg bg-white">
      {items.map((it) => (
        <button
          key={it.label}
          onClick={() => onSelect(it)}
          className="px-3 py-2 hover:bg-gray-100 border text-gray-600 border-gray-100 text-left"
        >
          {it.label} {t("seconds")}
        </button>
      ))}
    </div>
  );
}

function QuestionLimitMenu({ t }) {
  const items = [{ label: "one_answer" }, { label: "many_answers" }];
  return (
    <div className="mt-2 border rounded-lg shadow-lg bg-white">
      {items.map((it) => (
        <button
          key={it.label}
          disabled
          className="w-full px-3 py-2 hover:bg-gray-100 text-gray-600 text-left"
        >
          {t(it.label)}
        </button>
      ))}
    </div>
  );
}