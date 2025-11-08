"use client";
// src/app/page.js

import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useRouter } from "next/navigation";
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'

export default function Home(){
  const { t } = useTranslation()
  const router = useRouter()
  return (
    <div className="h-screen overflow-y-auto">
        <Header/>

        <section 
            className="relative min-h-screen flex items-center justify-center bg-cover bg-center md:pt-20" 
            style={{ backgroundImage: `linear-gradient(135deg, rgba(96, 52, 148, 0.9) 0%, rgba(96, 52, 148, 0.7) 100%), url('/bg-img-home.jpg')` }}>
            
            {/* 🎥 Vidéo en fond */}
            <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute top-0 left-0 w-full h-full object-cover z-0"
            >
                <source src="/bg-video-home.mp4" type="video/mp4" />
                Votre navigateur ne supporte pas la vidéo HTML5.
            </video>

            {/* 🟣 Overlay violet */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#603494e6] to-[#603494b3] z-0" />

            {/* 🧱 Contenu au-dessus */}            
            <div className="container mx-auto px-6 text-center text-white relative z-10">
                <div className="max-w-4xl mx-auto">
                    <motion.h1 
                        initial={{opacity:0,scale:0}} animate={{opacity:1,scale:1}} transition={{duration:.6}}
                        className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
                        {t('homeh1')}<span className="text-yellow-400 block mt-2">{t('homeh1b')}</span>
                    </motion.h1>
                    <motion.p 
                        initial={{opacity:0,scale:0}} animate={{opacity:1,scale:1}} transition={{duration:.6}}
                        className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto leading-relaxed">
                        {t('homep1')}
                    </motion.p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                        <motion.button 
                            onClick={() => router.push('/signup')}
                            initial={{opacity:0,scale:0}} animate={{opacity:1,scale:1}} transition={{duration:.6}}
                            type="button" 
                            className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-[#603494] text-white hover:bg-[#4a2773] shadow-lg hover:shadow-xl px-8 py-4 text-lg bg-green-500 hover:bg-green-600 border-none shadow-2xl transform hover:scale-105 transition-all duration-300"
                        >
                            <i className="ri-add-circle-line text-xl"></i>
                            {t('create')}
                        </motion.button>
                        <motion.button
                            onClick={() => router.push('/join')}
                            initial={{opacity:0,scale:0}} animate={{opacity:1,scale:1}} transition={{duration:.6}}
                            type="button" 
                            className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 text-[#603494] border-2 border-[#603494] hover:bg-[#603494] hover:text-primary px-8 py-4 text-lg bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white hover:text-[#603494] shadow-2xl transform hover:scale-105 transition-all duration-300"
                        >
                            <i className="ri-play-circle-line text-xl"></i>
                            {t('play')}
                        </motion.button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
                        <motion.div 
                            initial={{opacity:0,scale:0}} animate={{opacity:1,scale:1}} transition={{duration:.6}}
                            className="text-center"
                        >
                            <div className="w-16 h-16 flex items-center justify-center bg-green-500 rounded-full mx-auto mb-3 shadow-lg">
                                <i className="ri-lightbulb-line text-2xl text-white"></i>
                            </div>
                            <span className="text-sm font-semibold">{t('creative')}</span>
                        </motion.div>
                        <motion.div 
                            initial={{opacity:0,scale:0}} animate={{opacity:1,scale:1}} transition={{duration:.6}}
                            className="text-center"
                        >
                            <div className="w-16 h-16 flex items-center justify-center bg-blue-500 rounded-full mx-auto mb-3 shadow-lg">
                                <i className="ri-group-line text-2xl text-white"></i>
                            </div>
                            <span className="text-sm font-semibold">{t('collaborative')}</span>
                        </motion.div>
                        <motion.div 
                            initial={{opacity:0,scale:0}} animate={{opacity:1,scale:1}} transition={{duration:.6}}
                            className="text-center"
                        >
                            <div className="w-16 h-16 flex items-center justify-center bg-yellow-500 rounded-full mx-auto mb-3 shadow-lg">
                                <i className="ri-trophy-line text-2xl text-white"></i>
                            </div>
                            <span className="text-sm font-semibold">{t('competitive')}</span>
                        </motion.div>
                        <motion.div 
                            initial={{opacity:0,scale:0}} animate={{opacity:1,scale:1}} transition={{duration:.6}}
                            className="text-center"
                        >
                            <div className="w-16 h-16 flex items-center justify-center bg-red-500 rounded-full mx-auto mb-3 shadow-lg">
                                <i className="ri-heart-line text-2xl text-white"></i>
                            </div>
                            <span className="text-sm font-semibold">{t('passionate')}</span>
                        </motion.div>
                    </div>
                </div>
            </div>
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <i className="ri-arrow-down-line text-2xl text-white"></i>
            </div>
        </section>

        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2 
                        initial={{opacity:0,scale:0}} animate={{opacity:1,scale:1}} transition={{duration:.6}}
                        className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{t('homeh3')} <span
                            className="text-[#603494]"> Quizora</span> ?</motion.h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t('homep2')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    <motion.div
                        initial={{opacity:0,y:50}} animate={{opacity:1,y:0}} transition={{duration:.6}}
                        className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                        <div className="h-48 overflow-hidden">
                            <img alt="Quiz Intelligents"
                                className="w-full h-full object-cover object-top"
                                src="/hero-sect1.jpg"/>
                        </div>
                        <div className="p-8">
                            <div className="w-16 h-16 flex items-center justify-center bg-blue-500 rounded-full mb-6 shadow-lg"><i
                                    className="ri-brain-line text-2xl text-white"></i></div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('homeh4')}</h3>
                            <p className="text-gray-600 leading-relaxed">{t('homep3')}</p>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}}
                        className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                        <div className="h-48 overflow-hidden">
                            <img alt="Sessions en Direct"
                                className="w-full h-full object-cover object-top"
                                src="/hero-sect2.jpg" />
                        </div>
                        <div className="p-8">
                            <div className="w-16 h-16 flex items-center justify-center bg-green-500 rounded-full mb-6 shadow-lg"><i
                                    className="ri-live-line text-2xl text-white"></i></div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('homeh5')}</h3>
                            <p className="text-gray-600 leading-relaxed">{t('homep4')}</p>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}}
                        className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                        <div className="h-48 overflow-hidden">
                            <img alt="Analyses Détaillées"
                                className="w-full h-full object-cover object-top"
                                src="/hero-sect3.jpg" />
                        </div>
                        <div className="p-8">
                            <div className="w-16 h-16 flex items-center justify-center bg-yellow-500 rounded-full mb-6 shadow-lg"><i
                                    className="ri-bar-chart-line text-2xl text-white"></i></div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('homeh6')}</h3>
                            <p className="text-gray-600 leading-relaxed">{t('homep5')}</p>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}}
                        className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                        <div className="h-48 overflow-hidden">
                            <img alt="Multi-Plateforme"
                                className="w-full h-full object-cover object-top"
                                src="/hero-sect4.jpg" />
                        </div>
                        <div className="p-8">
                            <div className="w-16 h-16 flex items-center justify-center bg-red-500 rounded-full mb-6 shadow-lg"><i
                                    className="ri-smartphone-line text-2xl text-white"></i></div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('homeh7')}</h3>
                            <p className="text-gray-600 leading-relaxed">{t('homep6')}</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>

        <section className="relative py-20 bg-[#603494] text-white overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#603494] to-[#4a2773]"></div>
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">{t('homeh8')}</h2>
                    <p className="text-xl text-purple-100 max-w-3xl mx-auto">{t('homep7')}</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                    <div className="text-center group">
                        <div className="relative mb-6">
                            <div
                                className="w-20 h-20 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-full mx-auto group-hover:bg-white/20 transition-all duration-300">
                                <i className="ri-user-line text-3xl text-blue-500"></i></div>
                        </div>
                        <div className="text-4xl md:text-5xl font-bold mb-2 text-white">2M+</div>
                        <div className="text-purple-200 font-semibold">{t('homep8')}</div>
                    </div>
                    <div className="text-center group">
                        <div className="relative mb-6">
                            <div
                                className="w-20 h-20 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-full mx-auto group-hover:bg-white/20 transition-all duration-300">
                                <i className="ri-question-line text-3xl text-green-500"></i></div>
                        </div>
                        <div className="text-4xl md:text-5xl font-bold mb-2 text-white">500K+</div>
                        <div className="text-purple-200 font-semibold">{t('homep9')}</div>
                    </div>
                    <div className="text-center group">
                        <div className="relative mb-6">
                            <div
                                className="w-20 h-20 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-full mx-auto group-hover:bg-white/20 transition-all duration-300">
                                <i className="ri-play-line text-3xl text-yellow-500"></i></div>
                        </div>
                        <div className="text-4xl md:text-5xl font-bold mb-2 text-white">10M+</div>
                        <div className="text-purple-200 font-semibold">{t('homep10')}</div>
                    </div>
                    <div className="text-center group">
                        <div className="relative mb-6">
                            <div
                                className="w-20 h-20 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-full mx-auto group-hover:bg-white/20 transition-all duration-300">
                                <i className="ri-global-line text-3xl text-red-500"></i></div>
                        </div>
                        <div className="text-4xl md:text-5xl font-bold mb-2 text-white">195+</div>
                        <div className="text-purple-200 font-semibold">{t('homep11')}</div>
                    </div>
                </div>
                <div className="text-center mt-16">
                    <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-full px-8 py-4">
                        <div className="flex -space-x-2">
                            <div
                                className="w-10 h-10 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center">
                                <i className="ri-user-line text-white text-sm"></i></div>
                            <div
                                className="w-10 h-10 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                                <i className="ri-user-line text-white text-sm"></i></div>
                            <div
                                className="w-10 h-10 bg-yellow-500 rounded-full border-2 border-white flex items-center justify-center">
                                <i className="ri-user-line text-white text-sm"></i></div>
                            <div
                                className="w-10 h-10 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white">
                                +</div>
                        </div><span className="text-purple-100">{t('homep12')}</span>
                    </div>
                </div>
            </div>
            <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400/20 rounded-full animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-16 h-16 bg-green-400/20 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-20 w-12 h-12 bg-blue-400/20 rounded-full animate-pulse delay-500"></div>
            <div className="absolute bottom-20 left-1/2 w-8 h-8 bg-red-400/20 rounded-full animate-pulse delay-700"></div>
        </section>

        <section className="py-24 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 w-4 h-4 bg-white rounded-full animate-ping"></div>
                <div className="absolute top-20 right-20 w-6 h-6 bg-white rounded-full animate-ping delay-1000"></div>
                <div className="absolute bottom-20 left-20 w-3 h-3 bg-white rounded-full animate-ping delay-500"></div>
                <div className="absolute bottom-10 right-10 w-5 h-5 bg-white rounded-full animate-ping delay-700"></div>
                <div className="absolute top-1/2 left-1/3 w-2 h-2 bg-white rounded-full animate-ping delay-300"></div>
                <div className="absolute top-1/3 right-1/3 w-4 h-4 bg-white rounded-full animate-ping delay-900"></div>
            </div>
            <div className="container mx-auto px-6 text-center relative z-10">
                <div className="max-w-4xl mx-auto text-white">
                    <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">{t('homeh9a')}<span
                            className="block text-yellow-300 mt-2">{t('homeh9b')}</span></h2>
                    <p className="text-xl md:text-2xl mb-12 text-gray-100 max-w-3xl mx-auto leading-relaxed">{t('homep13')}</p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
                        <button type="button"
                            onClick={() => navigate('/register')}
                            className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-[#603494] text-[#603494] hover:text-white hover:bg-[#4a2773] shadow-lg hover:shadow-xl px-8 py-4 text-lg bg-white text-[#603494] hover:bg-gray-100 border-none shadow-2xl transform hover:scale-105 transition-all duration-300 text-xl px-12 py-5"><i
                                className="ri-rocket-line text-2xl"></i>
                                {t('startnow')}
                        </button>
                        <button type="button"
                            className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-transparent text-[#603494] border-2 border-[#603494] hover:bg-[#603494] hover:text-primary px-8 py-4 text-lg border-white text-white hover:bg-white hover:text-[#603494] shadow-2xl transform hover:scale-105 transition-all duration-300 text-xl px-12 py-5"><i
                                className="ri-play-circle-line text-2xl"></i>
                                {t('watchvideo')}
                        </button>
                    </div>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-lg">
                        <div className="flex items-center gap-3"><i className="ri-check-line text-2xl text-green-300"></i><span>{t('ludic')}</span></div>
                        <div className="flex items-center gap-3"><i className="ri-check-line text-2xl text-green-300"></i><span>{t('topanimation')}</span></div>
                        <div className="flex items-center gap-3"><i
                                className="ri-check-line text-2xl text-green-300"></i><span>{t('config')}</span></div>
                    </div>
                    <div className="mt-16 max-w-2xl mx-auto">
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                            <div className="flex items-center justify-center gap-4 mb-4">
                                <div className="flex items-center gap-2"><i className="ri-star-fill text-yellow-300 text-xl"></i><i
                                        className="ri-star-fill text-yellow-300 text-xl"></i><i
                                        className="ri-star-fill text-yellow-300 text-xl"></i><i
                                        className="ri-star-fill text-yellow-300 text-xl"></i><i
                                        className="ri-star-fill text-yellow-300 text-xl"></i></div><span
                                    className="text-xl font-semibold">4.9/5</span>
                            </div>
                            <p className="text-lg text-gray-100 italic">"{t('homep14')}"</p>
                            <p className="text-sm text-gray-300 mt-4">- {t('ceo')}, DigiTech Solutions</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <Footer/>
    </div>
  )
}
