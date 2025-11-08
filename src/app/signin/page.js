"use client";
import React, { useState } from 'react'
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from 'react-i18next'
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import axios from 'axios'
import { useAuth } from "../../context/AuthContext";
import { motion } from "framer-motion";


export default function SignIn(){
    const { t } = useTranslation()
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useRouter();

    // 🔹 Inscription avec Google (token -> backend Django)
      const handleGoogleSignin = async (credentialResponse) => {
        try {
          const res = await axios.post("http://localhost:4000/auth/google", {
            access_token: credentialResponse.credential,
          });

          login({
            access: res.data.access,
            user: res.data.user
          });

          localStorage.setItem("access", res.data.access);
          localStorage.setItem("user", JSON.stringify(res.data.user));

          const role = res.data.user.role;
          navigate(`/dashboard/${role}`);
        } catch (err) {
          console.error("Erreur Google:", err);
          alert("Erreur lors de la connexion Google");
        }
      };

      const handleGoogleError = () => {
        alert("Connexion Google échouée !");
      };

    const handleLogin = async (e) => {
      e.preventDefault();
      try {
        const res = await axios.post("http://localhost:4000/auth/login", {
          email,
          password,
        });

        login({
          access: res.data.access,
          user: res.data.user
        });

        localStorage.setItem("access", res.data.access);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        // Redirection en fonction du rôle
        navigate.push(`/dashboard/${res.data.user.role}`);
      } catch (err) {
        console.error("Erreur login:", err.response?.data || err.message);
        setError(err.response?.data || err.message); // Affichage de l'erreur 
      }
    };

    return (
      <div className="min-h-screen bg-[#603494] flex items-center justify-center">
          {/* HEADER */}
          <header className="bg-transparent flex items-center w-full justify-between fixed px-20 top-0 left-0 right-0">
            <Link
              href="/"
              className="flex items-center space-x-3 cursor-pointer"
            >
              <img src="/logo_blanc.png" width={120} alt='Logo Quizora'/>
            </Link>
            <div className="max-w-7xl flex items-center px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">

                <div className="flex items-center space-x-4">
                  <span className="text-white">{t('loginquest')}</span>
                  <Link
                    href="/signup"
                    className="px-6 py-2 text-white border border-white rounded-full hover:bg-white hover:text-primary transition-all duration-300 whitespace-nowrap cursor-pointer"
                  >
                    {t('signup')}
                  </Link>
                </div>
              </div>
            </div>
          </header>
          <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900">{t('signintext')}</h2>
                </div>
                {/* Boutons Google */}
                <div className="space-y-3 mb-6">
                  
                  <GoogleOAuthProvider clientId="VOTRE_CLIENT_ID_GOOGLE">
                      <GoogleLogin
                        onSuccess={handleGoogleSignin}
                        onError={handleGoogleError}
                        width="100%"
                        theme="outline"
                        size="large"
                        text="signin_with"
                        shape="pill"
                      />
                  </GoogleOAuthProvider>
                  
                </div>

                {/* Séparateur */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">{t('or')}</span>
                  </div>
                </div>

                {/* FORM */}
                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">{t('email')}</label>
                        <input
                          id="email"
                          required
                          className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-xl outline-[#603494] focus:border-transparent transition-all duration-300 text-sm"
                          placeholder="exemple@quiz.com"
                          type="text"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">{t('password')}</label>
                        <input
                          id="password"
                          required
                          className="w-full px-4 py-3 border text-gray-700 border-gray-300 rounded-xl outline-[#603494] focus:border-transparent transition-all duration-300 text-sm"
                          placeholder="Mot de passe"
                          type="password"
                          value={password}
                          onChange={e => setPassword(e.target.value)}
                        />
                    </div>
                    {error && <ErrorText errors={error} />}
                    <button type="submit"
                          className="w-full px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all duration-300 cursor-pointer bg-[#603494] text-white hover:bg-purple-700"
                        >
                        {t('connect')}
                    </button>
                </form>
              </motion.div>
            </div>
          </div>
      </div>
    )
}

function ErrorText ({ errors }) {
      if (!errors) return null;
      return (
        <div className='text-red-500 bg-red-100 py-2 px-4 rounded-lg w-full'>
          {errors.error}
        </div>
      );
};