"use client";

// src/app/dashboard/professional/page.js
import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useTranslation } from 'react-i18next'
import axios from "axios";


export default function DashboardProfessional() {

  const { t, i18n } = useTranslation()
  const { isAuthenticated, loading, user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isJoinOpen, setIsJoinOpen] = useState(false);
  const navigate = useRouter();
  const [plan, setPlan] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard"); // "dashboard" | "mesquiz" | "bibliotheque"
  const [myQuizzes, setMyQuizzes] = useState([]);
  const [allQuizzes, setAllQuizzes] = useState([]);
  const [myPresentation, setMyPresentation] = useState([]);
  const [allPresentation, setAllPresentation] = useState([]);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showStatsQuiz, setShowStatsQuiz] = useState(false);
  const [activeStatsTab, setActiveStatsTab] = useState("synthesis");
  const [showLeaderboardModal, setShowLeaderboardModal] = useState(null);
  const [showPodiumModal, setShowPodiumModal] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [message, setMessage] = useState(null);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [showDeleteForm, setShowDeleteForm] = useState(false);

    // 🔹 États dynamiques
  const [stats, setStats] = useState({
    quizzes: 0,
    activeSessions: 0,
    successRate: 0,
  });
  const [recentQuizzes, setRecentQuizzes] = useState([]);

  const themes = [
    { name: "Violet", primary: "#603494", background: "#F3E8FF", text: "#FFFFFF" },
    { name: "Bleu", primary: "#2563EB", background: "#EFF6FF", text: "#FFFFFF" },
    { name: "Vert", primary: "#059669", background: "#ECFDF5", text: "#FFFFFF" },
    { name: "Rouge", primary: "#DC2626", background: "#FECACA", text: "#FFFFFF" },
    { name: "Jaune", primary: "#F59E0B", background: "#FEF3C7", text: "#FFFFFF" },
  ];

  const menuRef = useRef(null);
  const menuRefB = useRef(null);

    // 🔹 Mapping couleurs
  const colors = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    yellow: "bg-yellow-100 text-yellow-600",
    purple: "bg-purple-100 text-purple-600",
  };

  const INACTIVITY_LIMIT = 3 * 60 * 60 * 1000; // 3h

  
  // 🔹 Vérifier auth au montage
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate.push("/signin");
    }
  }, [loading, isAuthenticated, navigate]);

  // 🔹 Gestion activité
  useEffect(() => {
    const updateActivity = () => {
      localStorage.setItem("lastActivity", Date.now().toString());
    };
    ["mousemove", "keydown", "scroll", "click"].forEach((evt) =>
      window.addEventListener(evt, updateActivity)
    );
    updateActivity();
    return () =>
      ["mousemove", "keydown", "scroll", "click"].forEach((evt) =>
        window.removeEventListener(evt, updateActivity)
      );
  }, []);

  // 🔹 Vérification inactivité
  useEffect(() => {
    const interval = setInterval(() => {
      const last = localStorage.getItem("lastActivity");
      const now = Date.now();
      if (last && now - parseInt(last, 10) > INACTIVITY_LIMIT) {
        localStorage.removeItem("access");
        localStorage.removeItem("user");
        logout();
        navigate.push("/signin");
      }
    }, 60 * 1000); // check chaque minute
    return () => clearInterval(interval);
  }, [logout, navigate]);

  // 🔹 Charger Mes Quiz et Bibliothèque
  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const token = localStorage.getItem("access");
        const [myRes, libRes] = await Promise.all([
          axios.get("http://localhost:4000/quiz/mine", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:4000/quiz/library", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);
        setMyQuizzes(myRes.data);
        setAllQuizzes(libRes.data);
      } catch (err) {
        console.error("Erreur récupération quiz:", err);
      }
    };
    fetchQuizzes();
  }, []);

    // 🔹 Charger Mes Présentations et Bibliothèque

  useEffect(() => {
    const fetchPresentations = async () => {
      try {
        const token = localStorage.getItem("access");
        const [myPre, libPre] = await Promise.all([
          axios.get("http://localhost:4000/quiz/premine", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:4000/quiz/librarypre", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);
        setMyPresentation(myPre.data);
        setAllPresentation(libPre.data);
      } catch (err) {
        console.error("Erreur récupération quiz:", err);
      }
    };
    fetchPresentations();
  }, []);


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


   // 🔹 Charger les données depuis l’API backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("access");

        const [statsRes, recentRes, planRes] = await Promise.all([
          axios.get("http://localhost:4000/dashboard/stats", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:4000/dashboard/recent-quizzes", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:4000/dashboard/plan", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        setStats(statsRes.data);
        setRecentQuizzes(recentRes.data);
        setPlan(planRes.data.name || "Basique");
      } catch (err) {
        console.error("Erreur chargement dashboard:", err);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    
      if (!searchTerm.trim()) {
        setSearchResults([]);
        return;
      }

      const term = searchTerm.toLowerCase();

      const filteredQuizzes = [...myQuizzes, ...allQuizzes].filter(q =>
        q.title.toLowerCase().includes(term)
      );

      const filteredPresentations = [...myPresentation, ...allPresentation].filter(p =>
        p.title.toLowerCase().includes(term)
      );

      setSearchResults([
        ...filteredQuizzes.map(q => ({ ...q, type: "quiz" })),
        ...filteredPresentations.map(p => ({ ...p, type: "presentation" })),
      ]);
  }, [searchTerm, myQuizzes, allQuizzes, myPresentation, allPresentation]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsJoinOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleClickOutsideB = (event) => {
      if (menuRefB.current && !menuRefB.current.contains(event.target)) {
        setIsCreateOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutsideB);
    return () => {
      document.removeEventListener("mousedown", handleClickOutsideB);
    };
  }, []);


  // 🔹 EDITION
  const handleEditQuiz = (quizId) => {
    navigate.replace(`/editor/${quizId}`);
  };

  const handleEditpresentation = (presentationId) => {
    navigate.replace(`/presentation/editor/${presentationId}`);
  };

  // 🔹 SUPPRESSION
  const handleDeleteQuiz = async (quizId) => {
    try {
      const token = localStorage.getItem("access");
      await axios.delete(`http://localhost:4000/quiz/quizzes/${quizId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setConfirmDelete(null);
      // ⚡ recharge la liste des récents
      setRecentQuizzes((prev) => prev.filter((q) => q.id !== quizId));
      setMyQuizzes((prev) => prev.filter((q) => q.id !== quizId));
    } catch (err) {
      console.error("❌ Erreur suppression quiz:", err);
    }
  };
  const handleDeletePresentation = async (presentationId) => {
    try {
      const token = localStorage.getItem("access");
      await axios.delete(`http://localhost:4000/quiz/presentation/${presentationId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setConfirmDelete(null);
    } catch (err) {
      console.error("❌ Erreur suppression presentation:", err);
    }
  };

  const handleStatsQuiz = async (quizId) => {
    try {
      const token = localStorage.getItem("access");
      const res = await axios.get(`http://localhost:4000/quiz/${quizId}/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setShowStatsQuiz(res.data);
    } catch (err) {
      console.error("Erreur chargement stats:", err);
    }
  };

  // 🔹 Classement complet (comme l'écran Leaderboard du jeu)
  const handleViewLeaderBoard = async (quizId) => {
    try {
      const token = localStorage.getItem("access");
      const res = await axios.get(`http://localhost:4000/quiz/${quizId}/leaderboard`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setShowLeaderboardModal(res.data);
    } catch (err) {
      console.error("Erreur chargement classement:", err);
    }
  };

  // 🔹 Top 3 podium final
  const handleViewPodium = async (quizId) => {
    try {
      const token = localStorage.getItem("access");
      const res = await axios.get(`http://localhost:4000/quiz/${quizId}/leaderboard`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setShowPodiumModal(res.data);
    } catch (err) {
      console.error("Erreur chargement podium:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#603494]">
        <div className="w-16 h-16 border-4 border-t-purple-600 border-gray-200 rounded-full animate-spin"></div>
      </div>
    );
  }


  return (
    <div className="bodybord min-h-screen bg-gray-50 overflow-hidden">
      {/* HEADER */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 cursor-pointer">
            <img src="/logo.png" alt="logo quizora" className="w-[130px]" />
          </Link>

          {/* Barre de recherche */}
          <div className="flex-1 max-w-2xl mx-8 relative">
            <form className="relative">
              <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>
              <input
                type="text"
                placeholder="Rechercher des quiz, présentations..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowDropdown(true);
                }}
                onFocus={() => setShowDropdown(true)}
                onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
                className="search-bar w-full pl-12 pr-4 py-3 bg-gray-100 text-gray-600 rounded-full focus:outline-none text-sm"
              />
            </form>
            {/* Résultats recherche */}
            {showDropdown && searchTerm.trim() && (
              <div className="absolute mt-2 w-full bg-white border rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
                {searchResults.length > 0 ? (
                  searchResults.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() =>
                        item.type === "quiz"
                          ? navigate.push(`/editor/${item.id}`)
                          : navigate.push(`/presentation/editor/${item.id}`)
                      }
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex justify-between"
                    >
                      <span>{item.title}</span>
                      <span className="text-xs text-gray-500 italic">
                        {item.type === "quiz" ? "Quiz" : "Présentation"}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-2 text-gray-500">Aucun résultat</div>
                )}
              </div>
            )}
          </div>

          {/* Actions rapides */}
          <div className="flex items-center space-x-4">
            {/* Actions rapides 
            {plan === "Basique" && (
              <button
                onClick={() => window.location.href = "/pricing"}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full hover:from-yellow-500 hover:to-orange-600"
              >
                <i className="ri-vip-crown-line text-lg"></i>
                <span className="font-medium">Passer au Premium</span>
              </button>
            )}*/}

            <button
              onClick={() => window.location.href = "/contact"} 
              className="contact-btn flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-[#603494] hover:bg-gray-100 rounded-lg">
              <i className="ri-customer-service-line text-lg"></i>
              <span>{t("contact")}</span>
            </button>

            {/* Créer */}
            <div className="relative" ref={menuRefB}>
              <button
                onClick={() => setIsCreateOpen(!isCreateOpen)}
                className="create-button flex items-center space-x-2 px-6 py-2 bg-[#603494] text-white rounded-full hover:bg-purple-700"
              >
                <i className="ri-add-line text-lg"></i>
                <span className="font-medium">{t("create2")}</span>
              </button>
              {isCreateOpen && (
                <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-2xl border py-2 px-4 z-50">
                  <button
                    onClick={() => navigate.push("/editor")}
                    className="flex items-center space-x-2 px-6 py-2 text-gray-600 hover:text-[#603494] cursor-pointer hover:bg-gray-100 rounded-lg"
                  >
                    <img src="/quiz_create.svg" alt="quiz" className="mr-4" width={50} />
                    <div>
                      <h3 className="font-semibold text-gray-800 text-left">{t("quizzes")}</h3>
                      <p className="text-sm text-gray-600 text-left">
                        {t("quizzes_desc")}
                      </p>
                    </div>
                  </button>
                  <button
                    onClick={() => navigate.push("/create-presentation")}
                    className="flex items-center space-x-2 px-6 py-2 text-gray-600 cursor-pointer hover:text-[#603494] hover:bg-gray-100 rounded-lg"
                  >
                    <img src="/presentation.svg" alt="quiz" className="mr-4" width={50} />
                    <div>
                      <h3 className="font-semibold text-gray-800 text-left">{t("presentation_plural")}</h3>
                      
                            <p className="text-sm text-gray-600 text-left">{t("presentation_desc")}</p>
                    </div>
                  </button>
                </div>
              )}
            </div>

            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setIsJoinOpen(!isJoinOpen)}
                className="join-button flex items-center space-x-2 px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700"
              >
                <i className="ri-corner-down-right-fill text-lg"></i>
                <span className="font-medium">{t("join")}</span>
              </button>
              {isJoinOpen && (
                <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-2xl border py-2 px-4 z-50">
                  <button
                    onClick={() => navigate.push("/join")}
                    className="flex items-center space-x-2 px-6 py-2 text-gray-600 hover:text-[#603494] hover:bg-gray-100 rounded-lg"
                  >
                    <img src="/quiz_create.svg" alt="quiz" className="mr-4" width={50} />
                    <div>
                      <h3 className="font-semibold text-gray-800 text-left">{t("quizzes")}</h3>
                      <p className="text-sm text-gray-600 text-left">
                        {t("quizzes_join_desc")}
                      </p>
                    </div>
                  </button>
                  <button
                    onClick={() => navigate.push("/presentation/join")}
                    className="flex items-center space-x-2 px-6 py-2 text-gray-600 hover:text-[#603494] hover:bg-gray-100 rounded-lg"
                  >
                    <img src="/presentation.svg" alt="quiz" className="mr-4" width={50} />
                    <div>
                      <h3 className="font-semibold text-gray-800 text-left">{t("presentation_plural")}</h3>
                      
                            <p className="text-sm text-gray-600 text-left">{t("presentation_join_desc")}</p>
                    </div>
                  </button>
                </div>
              )}
            </div>
            {/* MENU UTILISATEUR */}
            <div className="relative">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="menu-button w-10 h-10 bg-[#603494] rounded-full flex items-center justify-center hover:bg-purple-700"
              >
                <i className="ri-user-line text-white text-lg"></i>
              </button>
              {isOpen && (
                <div className="absolute right-0 top-12 w-72 bg-white rounded-xl shadow-2xl border py-2 z-50">
                  <div className="px-4 py-3 border-b">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-[#603494] rounded-full flex items-center justify-center">
                        <i className="ri-user-line text-white text-xl"></i>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800">
                          {user?.firstName} {user?.lastName}
                        </div>
                        <div className="text-sm text-gray-500">{user?.email}</div>
                        <div className="inline-flex items-center px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-600 mt-1">
                          <i className="ri-vip-crown-line text-yellow-500 mr-1"></i>
                          {plan}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="py-2">
                    <button 
                      onClick={() => {
                        setIsOpen(false);
                        setShowProfileModal(true);
                      }}
                      className="w-full flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50"
                    >
                      <i className="ri-user-3-line text-lg text-gray-500"></i>
                      <span>{t("profile_view")}</span>
                    </button>
                    <button 
                      onClick={() => {
                        setIsOpen(false);
                        setShowSettingsModal(true);
                      }}
                      className="w-full flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50"
                    >
                      <i className="ri-settings-3-line text-lg text-gray-500"></i>
                      <span>{t("settings")}</span>
                    </button>
                  </div>
                  <div className="border-t pt-2">
                    <button
                      onClick={logout}
                      className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50"
                    >
                      <i className="ri-logout-box-line text-lg"></i>
                      <span>{t("logout")}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      
     {/* BODY */}
      <div className="flex h-screen">
        {/* Sidebar */}
        <aside className="w-[19rem] bg-white shadow-sm border-r p-6 relative">
          <nav className="asidebar space-y-2">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-medium w-full ${
                activeTab === "dashboard" ? "text-[#603494] bg-purple-50" : "text-gray-700 hover:bg-gray-50 hover:text-[#603494]"
              }`}
            >
               <i className="ri-dashboard-3-line text-lg"></i>
               <span>{t("dashboard")}</span>
            </button>
            
            <button
              onClick={() => setActiveTab("mesquiz")}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-medium w-full ${
                activeTab === "mesquiz" ? "text-[#603494] bg-purple-50" : "text-gray-700 hover:bg-gray-50 hover:text-[#603494]"
              }`}
            >
                <i className="ri-questionnaire-line text-lg"></i>
                <span>{t("my_quizzes")}</span>
                <span className="ml-auto bg-gray-200 text-xs px-2 py-1 rounded-full">
                  {myQuizzes.length}
                </span>
            </button>

            <button
              onClick={() => setActiveTab("mespresentations")}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-medium w-full ${
                activeTab === "mespresentations" ? "text-[#603494] bg-purple-50" : "text-gray-700 hover:bg-gray-50 hover:text-[#603494]"
              }`}
            >
                <i className="ri-slideshow-line text-lg"></i>
                <span>{t("my_presentations")}</span>
                <span className="ml-auto bg-gray-200 text-xs px-2 py-1 rounded-full">
                  {myPresentation.length}
                </span>
            </button>
            
            <button
              onClick={() => setActiveTab("bibliotheque")}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-medium w-full ${
                activeTab === "bibliotheque" ? "text-[#603494] bg-purple-50" : "text-gray-700 hover:bg-gray-50 hover:text-[#603494]"
              }`}
            >
              <i className="ri-book-line text-lg"></i>
              <span>{t("library")}</span>
            </button>
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-8 pb-24">
          {activeTab === "dashboard" && (<>
              {/* Dashboard Content */}
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {t("welcome")} {user?.firstName || "Utilisateur"} 👋
                </h1>
                <p className="text-gray-600">
                  {t("welcome_desc")}
                </p>
              </div>

              {/* Stats */}
              <div className="stats-ctn grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                  { value: stats.quizzes, label: "quizzes_created", color: "blue", icon: "ri-questionnaire-line" },
                  { value: stats.activeSessions, label: "Sessions_created", color: "yellow", icon: "ri-time-line" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex items-center"
                  >
                    <div className={`p-3 rounded-lg flex items-center justify-center ${colors[item.color]}`}>
                      <i className={`${item.icon} text-2xl ${colors[item.color].split(" ")[1]}`}></i>
                    </div>
                    <div className="ml-4">
                      <p className="text-2xl font-bold text-gray-900">{t(item.value)}</p>
                      <p className="text-gray-600 text-sm">{t(item.label)}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions rapides */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">{t("quick_actions")}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { title: "create_new_quiz", class: "create-quiz-button", href: "/editor", label: "startnow", bgcolor: "bg-[#603494]", color: "purple", icon: "ri-add-circle-line" },
                    { title: "create_new_presentation", class: "create-presentation-button", href: "/create-presentation", label: "presentation_text", bgcolor: "bg-[#3B82F6]", color: "blue", icon: "ri-slideshow-line" },
                    { title: "launch_live", class: "live-button", href: "/live", label: "live_text", bgcolor: "bg-[#10B981]", color: "green", icon: "ri-live-line" },
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => navigate.push({ pathname: item.href })}
                      className={`${item.class} flex items-center space-x-3 p-4 ${item.bgcolor} text-white rounded-lg hover:bg-purple-700 transition-all duration-300 cursor-pointer`}
                    >
                      <i className={`${item.icon} text-2xl`}></i>
                      <div className="text-left">
                        <div className="font-semibold">{t(item.title)}</div>
                        <div className={`text-sm text-${item.color}-200`}>{t(item.label)}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent Quizzes */}
              <div className="recent_section bg-white rounded-xl shadow-sm border overflow-y-auto max-h-[400px]">
                <div className="p-6 border-b flex justify-between">
                  <h2 className="text-xl font-bold text-gray-900">{t("recent_quizzes")}</h2>
                </div>
                <div className="p-6 space-y-4">
                  {recentQuizzes.length > 0 ? (
                    recentQuizzes.map((quiz, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <h3 className="font-semibold text-gray-900">{quiz.title}</h3>
                          <p className="text-gray-600 text-sm">
                            {t("created_on")} {new Date(quiz.createdAt).toLocaleDateString()} • {quiz.participants} {t("participants")}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => handleEditQuiz(quiz.id)}
                            className="p-2 text-gray-600 hover:text-[#603494]" title={t("edit")}>
                            <i className="ri-edit-line text-lg"></i>
                          </button>
                          <button 
                            onClick={() => setConfirmDelete(quiz)}
                            className="p-2 text-gray-600 hover:text-blue-600" title={t("delete")}>
                            <i className="ri-delete-bin-line text-lg"></i>
                          </button>
                          <button
                            onClick={() => {
                              sessionStorage.setItem("selectedQuiz", JSON.stringify(quiz));
                              navigate.push("/live/game-mode-selector");
                            }}
                            className="p-2 text-gray-600 hover:text-green-600" title={t("play")}>
                            <i className="ri-play-circle-line text-lg"></i>
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-center">{t("no_recent_quizzes")}</p>
                  )}
                  {/* 🔹 Modal de confirmation */}
                  {confirmDelete && (
                    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                      <div className="bg-white p-6 rounded-lg shadow-lg w-[400px] text-center">
                        <h2 className="text-lg font-bold mb-4 text-gray-900">{t("confirm_delete")}</h2>
                        <p className="text-gray-600 mb-6">
                          {t("are_you_sure")}{" "}
                          <span className="font-semibold">{confirmDelete.title}</span> ?
                        </p>
                        <div className="flex justify-center gap-4">
                          <button
                            onClick={() => setConfirmDelete(null)}
                            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                          >
                            {t("cancel")}
                          </button>
                          <button
                            onClick={() => handleDeleteQuiz(confirmDelete.id)}
                            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                          >
                            {t("delete")}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div></>
          )}

          {activeTab === "mesquiz" && (
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">{t("my_quizzes")}</h2>
              {myQuizzes.length > 0 ? (
                myQuizzes.map((quiz, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 bg-gray-100 border border-gray-200 rounded-lg mb-2"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-900">{quiz.title}</h3>
                      <p className="text-gray-600 text-sm">
                        {new Date(quiz.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => handleStatsQuiz(quiz.id)}
                        className="px-2 py-1 text-white bg-primary hover:bg-purple-800 rounded-lg" title={t("views_rapports")}>
                        {t('rapports')}
                      </button>
                      <button 
                        onClick={() => handleViewLeaderBoard(quiz.id)}
                        className="px-2 py-1 text-white bg-green-600 hover:bg-green-800 rounded-lg" title={t("leaderboard_desc")}>
                        {t('leaderboard')}
                      </button>
                      <button 
                        onClick={() => handleViewPodium(quiz.id)}
                        className="px-2 py-1 text-white bg-blue-600 hover:bg-blue-800 rounded-lg" title={t("top3_desc")}>
                        {t('top3')}
                      </button>
                      <button 
                        onClick={() => handleEditQuiz(quiz.id)}
                        className="p-2 text-gray-600 hover:text-[#603494]" title={t("edit")}>
                        <i className="ri-edit-line text-lg"></i>
                      </button>
                      <button 
                        onClick={() => setConfirmDelete(quiz)}
                        className="p-2 text-gray-600 hover:text-blue-600" title={t("delete")}>
                        <i className="ri-delete-bin-line text-lg"></i>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">{t("no_my_quizzes")}</p>
              )}
              {/* 🔹 Modal de confirmation */}
                  {confirmDelete && (
                    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                      <div className="bg-white p-6 rounded-lg shadow-lg w-[400px] text-center">
                        <h2 className="text-lg font-bold mb-4 text-gray-900">{t("confirm_delete")}</h2>
                        <p className="text-gray-600 mb-6">
                          {t("are_you_sure")}{" "}
                          <span className="font-semibold">{confirmDelete.title}</span> ?
                        </p>
                        <div className="flex justify-center gap-4">
                          <button
                            onClick={() => setConfirmDelete(null)}
                            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                          >
                            {t("cancel")}
                          </button>
                          <button
                            onClick={() => handleDeleteQuiz(confirmDelete.id)}
                            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                          >
                            {t("delete")}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
            </div>
          )}

          {activeTab === "mespresentations" && (
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">{t("my_presentations")}</h2>
              {myPresentation.length > 0 ? (
                myPresentation.map((presentation, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 bg-gray-100 border border-gray-200 rounded-lg mb-2"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-900">{presentation.title}</h3>
                      <p className="text-gray-600 text-sm">
                        {presentation.participants} {t("participants")} • {new Date(presentation.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => handleEditpresentation(presentation.id)}
                        className="p-2 text-gray-600 hover:text-[#603494]" title={t("edit")}>
                        <i className="ri-edit-line text-lg"></i>
                      </button>
                      <button 
                        onClick={() => setConfirmDelete(presentation)}
                        className="p-2 text-gray-600 hover:text-blue-600" title={t("delete")}>
                        <i className="ri-delete-bin-line text-lg"></i>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">{t("no_my_presentation")}</p>
              )}
              {/* 🔹 Modal de confirmation */}
                  {confirmDelete && (
                    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                      <div className="bg-white p-6 rounded-lg shadow-lg w-[400px] text-center">
                        <h2 className="text-lg font-bold mb-4 text-gray-900">{t("confirm_delete")}</h2>
                        <p className="text-gray-600 mb-6">
                          {t("are_you_sure")}{" "}
                          <span className="font-semibold">{confirmDelete.title}</span> ?
                        </p>
                        <div className="flex justify-center gap-4">
                          <button
                            onClick={() => setConfirmDelete(null)}
                            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                          >
                            {t("cancel")}
                          </button>
                          <button
                            onClick={() => handleDeletePresentation(confirmDelete.id)}
                            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                          >
                            {t("delete")}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
            </div>
          )}

          {activeTab === "bibliotheque" && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">{t("library")}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allQuizzes.map((quiz, idx) => {
                  const theme = themes.find((t) => t.name === quiz.theme) || themes[0]; // par défaut Violet

                  return (
                    <div
                      key={idx}
                      className="relative shadow-md rounded-lg p-4 hover:shadow-xl transition group"
                      style={{ backgroundColor: theme.background, color: theme.primary }}
                    >
                      <div>
                        <h3 className="font-semibold mb-2">{quiz.title}</h3>
                        <p className="text-sm">{quiz.participants} {t('participants')}</p>
                      </div>
                      <i className="ri-play-fill absolute top-4 right-4 text-2xl"></i>

                      {/* Boutons au survol */}
                      <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                        <button 
                          onClick={() =>
                            navigate.push("/game-mode", { state: { quiz } }) // ✅ on transmet le quiz
                          }
                          className="mx-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                          <i className="ri-play-fill"></i> {t("play_direct")}
                        </button>
                        <button className="mx-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                          <i className="ri-delete-bin-line"></i> {t("delete")}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {showStatsQuiz && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
              <div className="bg-white w-[80%] max-w-5xl max-h-[90%] rounded-lg shadow-lg p-6 relative">
                <button
                  onClick={() => setShowStatsQuiz(false)}
                  className="absolute top-3 right-3 text-gray-500 hover:text-red-600"
                >
                  <i className="ri-close-line text-2xl"></i>
                </button>

                <h2 className="text-2xl font-bold mb-6 text-gray-900">
                  {t("quiz_stats")} : {showStatsQuiz.title}
                </h2>

                {/* Onglets */}
                <div className="flex border-b border-gray-200 mb-4">
                  {["synthesis", "participants", "questions"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveStatsTab(tab)}
                      className={`px-6 py-2 text-sm font-medium border-b-2 transition-all duration-200 ${
                        activeStatsTab === tab
                          ? "border-[#603494] text-[#603494]"
                          : "border-transparent text-gray-500 hover:text-[#603494]"
                      }`}
                    >
                      {t(tab)}
                    </button>
                  ))}
                </div>

                <div className="h-[70%] overflow-y-auto">
                  {/* Contenu des onglets */}
                  {activeStatsTab === "synthesis" && (
                    <div className="animate-fadeIn">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        <div className="p-4 bg-green-50 rounded-lg text-center">
                          <p className="text-3xl font-bold text-green-700">
                            {showStatsQuiz.successRate}%
                          </p>
                          <p className="text-gray-600">{t("good_answer")}</p>
                        </div>
                        <div className="p-4 bg-purple-50 rounded-lg text-center">
                          <p className="text-3xl font-bold text-purple-700">
                            {showStatsQuiz.participants}
                          </p>
                          <p className="text-gray-600">{t('participants')}</p>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg text-center">
                          <p className="text-3xl font-bold text-blue-700">
                            {showStatsQuiz.questions}
                          </p>
                          <p className="text-gray-600">{t('questions')}</p>
                        </div>
                        <div className="p-4 bg-yellow-50 rounded-lg text-center">
                          <p className="text-3xl font-bold text-yellow-700">
                            {showStatsQuiz.duration}
                          </p>
                          <p className="text-gray-600">{t('duration_m')}</p>
                        </div>
                      </div>
                      <p className="text-gray-600 text-center">
                        {t("synthesis_description")}
                      </p>
                    </div>
                  )}

                  {activeStatsTab === "participants" && (
                    <div className="animate-fadeIn">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b text-gray-800">
                            <th className="text-left py-2">{t('name')}</th>
                            <th className="text-center">{t('score')}</th>
                            <th className="text-center">%</th>
                          </tr>
                        </thead>
                        <tbody>
                          {showStatsQuiz.results.map((r, idx) => (
                            <tr key={idx} className="border-b text-gray-800">
                              <td className="py-2">{r.name}</td>
                              <td className="text-center">{r.score}/{r.total}</td>
                              <td className="text-center">{r.percentage}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {activeStatsTab === "questions" && (
                    <div className="animate-fadeIn">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b text-gray-800">
                            <th className="text-left py-2">{t('questions')}</th>
                            <th className="text-center">{t('type')}</th>
                            <th className="text-center">{t('good_answer')}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {showStatsQuiz.detailedQuestions.map((q, idx) => (
                            <tr key={idx} className="border-b text-gray-800">
                              <td className="py-2">{q.index}. {q.question}</td>
                              <td className="text-center">{t(q.type)}</td>
                              <td className="text-center text-green-700">{q.correctRate}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
                
              </div>
            </div>
          )}

          {showLeaderboardModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white w-[60%] h-[85%] rounded-lg shadow-lg p-6 relative">
                <button
                  onClick={() => setShowLeaderboardModal(null)}
                  className="absolute top-3 right-3 text-gray-500 hover:text-red-600"
                >
                  <i className="ri-close-line text-2xl"></i>
                </button>

                <h2 className="text-2xl font-bold mb-4 text-gray-900 text-center">
                  Classement - {showLeaderboardModal.quizTitle}
                </h2>

                <ul className="space-y-3 h-full overflow-y-auto">
                  {showLeaderboardModal.leaderboard.map((p, i) => (
                    <li
                      key={p.id}
                      className={`flex justify-between items-center text-gray-800 px-4 py-2 rounded ${
                        i < 3 ? "bg-yellow-100 font-semibold" : "bg-gray-100"
                      }`}
                    >
                      <span>{i + 1}.</span>
                      <span>{p.name}</span>
                      <span>{p.score} pts</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {showPodiumModal && (
            <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
              <div className="bg-gradient-to-br from-purple-700 to-indigo-900 text-white w-[70%] rounded-lg shadow-2xl p-8 relative text-center">
                <button
                  onClick={() => setShowPodiumModal(null)}
                  className="absolute top-3 right-3 text-white hover:text-red-400"
                >
                  <i className="ri-close-line text-2xl"></i>
                </button>

                <h2 className="text-3xl font-bold mb-8">
                  🏆 Top 3 - {showPodiumModal.quizTitle}
                </h2>

                <div className="flex justify-center items-end space-x-8">
                  {showPodiumModal.leaderboard.slice(0, 3).map((p, i) => {
                    const colors = ["#FFD700", "#C0C0C0", "#CD7F32"];
                    const heights = ["h-[200px]", "h-[250px]", "h-[150px]"];
                    return (
                      <div key={i} className="flex flex-col items-center">
                        <div
                          className={`w-[120px] ${heights[i]} rounded-t-xl flex items-center justify-center font-bold text-2xl`}
                          style={{ backgroundColor: colors[i] }}
                        >
                          {p.name}
                        </div>
                        <div className="text-lg mt-2">{p.score} pts</div>
                        <div className="text-sm text-gray-200">
                          {p.correctAnswers}/{p.totalQuestions} correctes
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {showProfileModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[999]">
          <div className="bg-white rounded-xl shadow-2xl w-[450px] p-6 relative">
            <button
              onClick={() => setShowProfileModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-600"
            >
              <i className="ri-close-line text-2xl"></i>
            </button>

            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-[#603494] flex items-center justify-center mb-4">
                <i className="ri-user-line text-white text-3xl"></i>
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-1">
                {user.firstName} {user.lastName}
              </h2>
              <p className="text-gray-500">{user.email}</p>
              <span className="mt-3 inline-flex items-center px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600">
                <i className="ri-vip-crown-line text-yellow-500 mr-1"></i> {plan}
              </span>

              <div className="mt-6 w-full border-t pt-4 text-center">
                <p className="text-gray-600 text-sm">
                  Membre depuis le{" "}
                  <span className="font-medium">
                    {new Date(user.createdAt || Date.now()).toLocaleDateString()}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {showSettingsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[999]">
          <div className="bg-white rounded-xl shadow-2xl w-[520px] p-6 relative overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setShowSettingsModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-600"
            >
              <i className="ri-close-line text-2xl"></i>
            </button>

            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <i className="ri-settings-3-line mr-2 text-[#603494]"></i>
              {t("settings")}
            </h2>

            {/* Message global */}
            {message && (
              <div className="mb-3 p-2 text-sm rounded bg-gray-100 text-center text-gray-700">
                {message}
              </div>
            )}

            {/* Bloc Langue & Thème */}
            <div className="space-y-4 border-b pb-5 mb-5">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">{t("language")}</span>
                <select
                  onChange={(e) => i18n.changeLanguage(e.target.value)}
                  defaultValue={i18n.language}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700"
                >
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="pt">Português</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-700">{t("dark_mode")}</span>
                <input
                  type="checkbox"
                  onChange={(e) => {
                    if (e.target.checked) document.body.classList.add("dark");
                    else document.body.classList.remove("dark");
                  }}
                  className="w-5 h-5 text-[#603494] border-gray-300 rounded focus:ring-[#603494]"
                />
              </div>
            </div>

            {/* ✅ OPTIONS DE COMPTE */}
            <div className="space-y-6">

              {/* 🔒 Modifier mot de passe */}
              <div>
                <button
                  onClick={() => setShowPasswordForm((prev) => !prev)}
                  className="flex items-center w-full justify-between px-4 py-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
                >
                  <span className="flex items-center text-gray-800 font-medium">
                    <i className="ri-lock-password-line mr-2 text-[#603494]"></i>
                    Modifier le mot de passe
                  </span>
                  <i
                    className={`ri-arrow-${showPasswordForm ? "up" : "down"}-s-line text-lg text-gray-600`}
                  ></i>
                </button>

                {showPasswordForm && (
                  <div className="mt-3 bg-gray-50 p-4 rounded-lg border animate-fadeIn">
                    <input
                      type="password"
                      placeholder="Ancien mot de passe"
                      value={passwordData.oldPassword}
                      onChange={(e) =>
                        setPasswordData({ ...passwordData, oldPassword: e.target.value })
                      }
                      className="w-full border rounded-lg px-3 py-2 text-sm mb-3 focus:ring-[#603494] focus:border-[#603494]"
                    />
                    <input
                      type="password"
                      placeholder="Nouveau mot de passe"
                      value={passwordData.newPassword}
                      onChange={(e) =>
                        setPasswordData({ ...passwordData, newPassword: e.target.value })
                      }
                      className="w-full border rounded-lg px-3 py-2 text-sm mb-3 focus:ring-[#603494] focus:border-[#603494]"
                    />
                    <input
                      type="password"
                      placeholder="Confirmer le nouveau mot de passe"
                      value={passwordData.confirmPassword}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          confirmPassword: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 text-sm mb-4 focus:ring-[#603494] focus:border-[#603494]"
                    />

                    <button
                      disabled={loading}
                      onClick={async () => {
                        if (!passwordData.oldPassword || !passwordData.newPassword) {
                          setMessage("Veuillez remplir tous les champs.");
                          return;
                        }
                        if (passwordData.newPassword !== passwordData.confirmPassword) {
                          setMessage("Les nouveaux mots de passe ne correspondent pas.");
                          return;
                        }

                        try {
                          setLoading(true);
                          setMessage(null);
                          const token = localStorage.getItem("access");
                          await axios.post(
                            "http://localhost:4000/auth/change-password",
                            passwordData,
                            { headers: { Authorization: `Bearer ${token}` } }
                          );
                          setMessage("✅ Mot de passe modifié avec succès.");
                          setPasswordData({
                            oldPassword: "",
                            newPassword: "",
                            confirmPassword: "",
                          });
                          setShowPasswordForm(false);
                        } catch (err) {
                          console.error(err);
                          setMessage("❌ Erreur lors de la modification du mot de passe.");
                        } finally {
                          setLoading(false);
                        }
                      }}
                      className="w-full bg-[#603494] text-white rounded-lg py-2 font-semibold hover:bg-purple-700 transition"
                    >
                      {loading ? "Mise à jour..." : "Confirmer le changement"}
                    </button>
                  </div>
                )}
              </div>

              {/* 🗑️ Supprimer le compte */}
              <div>
                <button
                  onClick={() => setShowDeleteForm((prev) => !prev)}
                  className="flex items-center w-full justify-between px-4 py-3 bg-red-50 rounded-lg hover:bg-red-100 transition"
                >
                  <span className="flex items-center text-red-700 font-medium">
                    <i className="ri-delete-bin-6-line mr-2"></i>
                    Supprimer définitivement mon compte
                  </span>
                  <i
                    className={`ri-arrow-${showDeleteForm ? "up" : "down"}-s-line text-lg text-red-600`}
                  ></i>
                </button>

                {showDeleteForm && (
                  <div className="mt-3 bg-red-50 p-4 rounded-lg border border-red-200 animate-fadeIn">
                    <p className="text-sm text-gray-700 mb-3">
                      ⚠️ Cette action est <span className="font-semibold text-red-700">irréversible</span>.
                      Toutes vos données, quiz et statistiques seront supprimées.
                    </p>

                    <input
                      type="password"
                      placeholder="Saisissez votre mot de passe pour confirmer"
                      value={deleteConfirm}
                      onChange={(e) => setDeleteConfirm(e.target.value)}
                      className="w-full border rounded-lg px-3 py-2 text-sm mb-3 focus:ring-red-500 focus:border-red-500"
                    />

                    <button
                      disabled={loading}
                      onClick={async () => {
                        if (!deleteConfirm.trim()) {
                          setMessage("Veuillez confirmer votre mot de passe.");
                          return;
                        }
                        try {
                          setLoading(true);
                          setMessage(null);
                          const token = localStorage.getItem("access");
                          await axios.post(
                            "http://localhost:4000/auth/delete-account",
                            { password: deleteConfirm },
                            { headers: { Authorization: `Bearer ${token}` } }
                          );
                          setMessage("✅ Compte supprimé avec succès.");
                          setTimeout(() => {
                            localStorage.clear();
                            logout();
                            window.location.href = "/";
                          }, 1500);
                        } catch (err) {
                          console.error(err);
                          setMessage("❌ Mot de passe incorrect ou erreur serveur.");
                        } finally {
                          setLoading(false);
                        }
                      }}
                      className="w-full bg-red-600 text-white rounded-lg py-2 font-semibold hover:bg-red-700 transition"
                    >
                      {loading ? "Suppression..." : "Supprimer mon compte"}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Fermer */}
            <div className="flex justify-end mt-6 border-t pt-4">
              <button
                onClick={() => setShowSettingsModal(false)}
                className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
