"use client";
import React, { useState } from "react";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from 'react-i18next'
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../context/AuthContext";

export default function SignUp() {
  const [accountType, setAccountType] = useState(null);
  const router = useRouter();
  const { t, i18n } = useTranslation()
  const { login } = useAuth();
  const [error, setError] = useState('');
  const API = "http://localhost:4000";

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    role: "player",
  });

  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Formulaire classique
  const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const res = await axios.post(`${API}/auth/signup`, {
          ...form,  
          role: accountType,
        });

        console.log("Donnée user", res.data);

        login({
          access: res.data.access,
          user: res.data.user
        });

        localStorage.setItem("access", res.data.access);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        // Redirection selon rôle
        const role = res.data.user.role;
        router.push(`/dashboard/${role}`);
      } catch (err) {
        setError(err.response?.data || err.message);
      }
  };

  // Google OAuth
  const handleGoogleSignup = async (credentialResponse) => {
    try {
      const res = await axios.post(`${API}/auth/google`, {
        access_token: credentialResponse.credential,
        role: accountType,
      });
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      const role = res.data.user.role;
      router.push(`/dashboard/${role}`);
    } catch (err) {
      alert("Erreur Google");
    }
  };

 
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#603494] py-10">
        <header className="fixed top-0 left-0 right-0 flex justify-between items-center px-20 py-2">
            
            <a href="/"><img src="/logo_blanc.png" alt="logo quizora" width={120}/></a>
            <div className="max-w-7xl flex items-center px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">

                <div className="flex items-center space-x-4">
                  <span className="text-white">{t('signupquest')}</span>
                  <Link
                    href="/signin"
                    className="px-6 py-2 text-white border border-white rounded-full hover:bg-white hover:text-primary transition-all duration-300 whitespace-nowrap cursor-pointer"
                  >
                    {t('signin')}
                  </Link>
                </div>
              </div>
            </div>
        </header>
        <AnimatePresence mode="wait">
          {!accountType ? (
            // ---- ÉTAPE 1 ----
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center"
            >
              <h2 className="text-2xl font-bold mb-8 text-white">
                Choisis le type de compte qui te correspond
              </h2>
              <div className="grid grid-cols-2 gap-6 w-full max-w-3xl">
                <button
                  onClick={() => setAccountType("professional")}
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg p-8 flex flex-col items-center"
                >
                  <i className="ri-presentation-fill text-4xl mb-4"></i>
                  <span className="font-semibold">Professionnel</span>
                </button>
                <button
                  onClick={() => setAccountType("teacher")}
                  disabled
                  className="bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-lg p-8 flex flex-col items-center"
                >
                  <i className="ri-book-2-fill text-4xl mb-4"></i>
                  <span className="font-semibold">Enseignant</span>
                </button>
                <button
                  onClick={() => setAccountType("student")}
                  disabled
                  className="bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg shadow-lg p-8 flex flex-col items-center"
                >
                  <i className="ri-user-3-fill text-4xl mb-4"></i>
                  <span className="font-semibold">Étudiant</span>
                </button>
                <button
                  onClick={() => setAccountType("family")}
                  disabled
                  className="bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-lg p-8 flex flex-col items-center"
                >
                  <i className="ri-sofa-fill text-4xl mb-4"></i>
                  <span className="font-semibold">Famille et amis</span>
                </button>
              </div>
            </motion.div>
          ) : (
            // ---- ÉTAPE 2 ----
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 relative"
            >

              <h2 className="text-2xl text-[#603494] font-bold mb-6 text-center">
                Créer un compte {accountType}
              </h2>

              <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
                <GoogleLogin
                  onSuccess={handleGoogleSignup}
                  onError={() => alert("Erreur Google")}
                  width="100%"
                  theme="outline"
                  size="large"
                  text="signup_with"
                  shape="pill"
                />
              </GoogleOAuthProvider>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">ou</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {error && <ErrorText errors={error} />}
                <input
                  name="first_name"
                  placeholder="Prénom"
                  required
                  onChange={handleChange}
                  className="w-full px-4 py-2 text-gray-600 border rounded-lg"
                />
                <input
                  name="last_name"
                  placeholder="Nom"
                  required
                  onChange={handleChange}
                  className="w-full px-4 py-2 text-gray-600 border rounded-lg"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                  onChange={handleChange}
                  className="w-full px-4 py-2 text-gray-600 border rounded-lg"
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Mot de passe"
                  required
                  onChange={handleChange}
                  className="w-full px-4 py-2 border text-gray-600 rounded-lg"
                />

                <label className="flex items-center text-gray-600 text-sm">
                  <input
                    type="checkbox"
                    className="mr-2"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                  />
                  J’accepte les CGU et la politique de confidentialité
                </label>
                <div className="flex items-center justify-between w-full">
                  <button
                    onClick={() => setAccountType(null)}
                    className="flex items-center gap-2 px-4 py-2 w-[30%] mr-1 bg-primary/20 backdrop-blur-sm border border-gray-300 rounded-lg shadow hover:bg-white transition-all"
                  >
                    <i className="ri-arrow-left-line text-gray-700"></i>
                    <span className="text-gray-700 font-medium">Retour</span>
                  </button>
                  <button
                    type="submit"
                    disabled={!acceptTerms}
                    className={`w-[70%] py-2 rounded-lg font-semibold ${
                      acceptTerms
                        ? "bg-[#603494] text-white hover:bg-purple-700"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    Créer mon compte
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
    </div>
  );
}

function ErrorText ({ errors }) {
      if (!errors) return null;
      return (
        <div className='text-red-500 bg-red-100 py-2 px-4 rounded-lg w-full'>
          {errors.error}
        </div>
      );
};