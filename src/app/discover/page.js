"use client";

import React from 'react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { useTranslation } from 'react-i18next'

export default function Discover(){
    const { t } = useTranslation();

    return(
        <div className="h-screen bg-white overflow-y-auto">
            <Header/>
            <section className="relative min-h-screen px-8 md:px-20 py-16 md:py-32 flex items-center justify-center bg-cover bg-center"
                style={{backgroundImage: `linear-gradient(135deg, rgba(96, 52, 148, 0.85) 0%, rgba(34, 197, 94, 0.85) 100%), url(/bg-img-home2.png)`}}
                >
                <div className="container mx-auto px-6 text-center text-white relative z-10">
                    <div className="max-w-5xl mx-auto">
                        <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">{t('hero_title')}<span
                            className="text-yellow-400 block mt-2">{t('hero_subtitle')}</span></h1>
                        <p className="text-2xl md:text-3xl mb-12 text-gray-100 max-w-4xl mx-auto leading-relaxed">{t('hero_description')}</p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
                            <button type="button"
                            className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-[#603494] text-white hover:bg-[#4a2773] shadow-lg hover:shadow-xl px-8 py-4 text-lg bg-yellow-500 hover:bg-yellow-600 text-[#603494] border-none shadow-2xl transform hover:scale-105 transition-all duration-300 text-xl px-12 py-5"><i
                            className="ri-play-circle-line text-2xl"></i>{t('watch_demo')}</button>
                            <button type="button"
                            className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-white text-[#603494] border-2 border-[#603494] hover:bg-[#603494] hover:text-primary px-8 py-4 text-lg bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white hover:text-[#603494] shadow-2xl transform hover:scale-105 transition-all duration-300 text-xl px-12 py-5"><i
                            className="ri-download-line text-2xl"></i>{t('download_guide')}</button></div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                            <div className="w-16 h-16 flex items-center justify-center bg-blue-500 rounded-full mx-auto mb-4 shadow-lg"><i
                                className="ri-magic-line text-2xl text-white"></i></div>
                            <h3 className="text-xl font-bold mb-3">{t('intuitive_creation')}</h3>
                            <p className="text-gray-200">{t('intuitive_creation_desc')}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                            <div className="w-16 h-16 flex items-center justify-center bg-green-500 rounded-full mx-auto mb-4 shadow-lg"><i
                                className="ri-group-line text-2xl text-white"></i></div>
                            <h3 className="text-xl font-bold mb-3">{t('max_engagement')}</h3>
                            <p className="text-gray-200">{t('max_engagement_desc')}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                            <div className="w-16 h-16 flex items-center justify-center bg-red-500 rounded-full mx-auto mb-4 shadow-lg"><i
                                className="ri-bar-chart-line text-2xl text-white"></i></div>
                            <h3 className="text-xl font-bold mb-3">{t('advanced_analysis')}</h3>
                            <p className="text-gray-200">{t('advanced_analysis_desc')}</p>
                        </div>
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"><i
                    className="ri-arrow-down-line text-3xl text-white"></i>
                </div>
            </section>
            <section className="px-8 md:px-20 py-16 md:py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8">{t('feature_title')} <span
                        className="text-[#603494]"> {t('feature_title2')}</span></h2>
                    <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">{t('feature_description')}</p>
                </div>
                <div className="space-y-24">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="flex-1">
                            <img alt="Éditeur Avancé"
                                className="w-full h-96 object-cover object-top rounded-2xl shadow-2xl"
                                src="/hero-sect5.jpg" />
                        </div>
                        <div className="flex-1">
                            <div className="w-20 h-20 flex items-center justify-center bg-blue-500 rounded-2xl mb-8 shadow-lg"><i
                                className="ri-edit-line text-3xl text-white"></i></div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-6">{t('advanced_editor')}</h3>
                            <p className="text-xl text-gray-600 mb-8 leading-relaxed">{t('advanced_editor_desc')}</p>
                            <ul className="space-y-4">
                            <li className="flex items-center gap-4">
                                <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                className="text-lg text-gray-700">{t('multiple_choice')}</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                className="text-lg text-gray-700">{t('true_false')}</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                className="text-lg text-gray-700">{t('open_questions')}</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                className="text-lg text-gray-700">{t('media_support')}</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                className="text-lg text-gray-700">{t('timers')}</span>
                            </li>
                            </ul>
                        </div>
                    </div>
                    <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
                        <div className="flex-1">
                            <img alt="Sessions Interactives"
                                className="w-full h-96 object-cover object-top rounded-2xl shadow-2xl"
                                src="/hero-sect6.jpg" />
                        </div>
                        <div className="flex-1">
                            <div className="w-20 h-20 flex items-center justify-center bg-green-500 rounded-2xl mb-8 shadow-lg"><i
                                className="ri-live-line text-3xl text-white"></i></div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-6">{t('live_sessions')}</h3>
                            <p className="text-xl text-gray-600 mb-8 leading-relaxed">{t('live_sessions_desc')}</p>
                            <ul className="space-y-4">
                            <li className="flex items-center gap-4">
                                <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                className="text-lg text-gray-700">{t('live_chat')}</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                className="text-lg text-gray-700">{t('reactions')}</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                className="text-lg text-gray-700">{t('dynamic_elements')}</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                className="text-lg text-gray-700">{t('auto_moderation')}</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                className="text-lg text-gray-700">{t('session_recording')}</span>
                            </li>
                            </ul>
                        </div>
                    </div>
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="flex-1">
                            <img alt="IA Intégrée" className="w-full h-96 object-cover object-top rounded-2xl shadow-2xl"
                                src="/hero-sect7.jpg" />
                        </div>
                        <div className="flex-1">
                            <div className="w-20 h-20 flex items-center justify-center bg-purple-500 rounded-2xl mb-8 shadow-lg"><i
                                className="ri-brain-line text-3xl text-white"></i></div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-6">{t('ai_integration')}</h3>
                            <p className="text-xl text-gray-600 mb-8 leading-relaxed">{t('ai_integration_desc')}</p>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-4">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                    className="text-lg text-gray-700">{t('auto_question_gen')}</span>
                                </li>
                                <li className="flex items-center gap-4">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                    className="text-lg text-gray-700">{t('improvement_suggestions')}</span>
                                </li>
                                <li className="flex items-center gap-4">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                    className="text-lg text-gray-700">{t('parcour_adaptatif')}</span>
                                </li>
                                <li className="flex items-center gap-4">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                    className="text-lg text-gray-700">{t('difficulty_detection')}</span>
                                </li>
                                <li className="flex items-center gap-4">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                    className="text-lg text-gray-700">{t('personalized_recommendations')}</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
                        <div className="flex-1">
                            <img alt="Multi-Plateforme"
                                className="w-full h-96 object-cover object-top rounded-2xl shadow-2xl"
                                src="/hero-sect8.jpg" />
                        </div>
                        <div className="flex-1">
                            <div className="w-20 h-20 flex items-center justify-center bg-red-500 rounded-2xl mb-8 shadow-lg"><i
                                className="ri-smartphone-line text-3xl text-white"></i></div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-6">{t('multi_platform')}</h3>
                            <p className="text-xl text-gray-600 mb-8 leading-relaxed">{t('multi_platform_desc')}</p>
                            <ul className="space-y-4">
                            <li className="flex items-center gap-4">
                                <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                className="text-lg text-gray-700">{t('ios_android')}</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                className="text-lg text-gray-700">{t('responsive_web')}</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                className="text-lg text-gray-700">{t('auto_sync')}</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                className="text-lg text-gray-700">{t('offline_mode')}</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                className="text-lg text-gray-700">{t('push_notifications')}</span>
                            </li>
                            </ul>
                        </div>
                    </div>
                </div>
                </div>
            </section>
            <section className="px-8 md:px-20 py-16 md:py-24 bg-purple-100">
                <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8">{t('how_it_works')} <span
                        className="text-[#603494]">{t('how_it_works2')}</span> ?</h2>
                    <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">{t('how_it_works_desc')}</p>
                </div>
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        <div className="relative group">
                            <div
                                className="bg-gray-50 rounded-3xl p-8 hover:bg-white hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                                <div className="h-48 mb-8 rounded-2xl overflow-hidden">
                                    <img alt="Créez votre quiz"
                                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                        src="/hero-sect9.jpg" />
                                </div>
                                <div className="flex items-start gap-6">
                                    <div className="flex-shrink-0">
                                    <div className="w-16 h-16 flex items-center justify-center bg-blue-500 rounded-2xl shadow-lg mb-4"><i
                                        className="ri-add-circle-line text-2xl text-white"></i></div>
                                    <div className="text-4xl font-bold text-gray-300 text-center">01</div>
                                    </div>
                                    <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('step1_title')}</h3>
                                    <p className="text-lg text-gray-600 leading-relaxed">{t('step1_desc')}</p>
                                    </div>
                                </div>
                            </div>
                            <div
                                className="hidden md:block absolute top-1/2 -right-8 w-16 h-0.5 bg-gradient-to-r from-[#603494] to-transparent transform -translate-y-1/2 z-10">
                            </div>
                        </div>
                        <div className="relative group">
                            <div
                                className="bg-gray-50 rounded-3xl p-8 hover:bg-white hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                                <div className="h-48 mb-8 rounded-2xl overflow-hidden">
                                    <img alt="Partagez le code"
                                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                        src="/hero-sect10.jpg" />
                                </div>
                                <div className="flex items-start gap-6">
                                    <div className="flex-shrink-0">
                                    <div className="w-16 h-16 flex items-center justify-center bg-green-500 rounded-2xl shadow-lg mb-4"><i
                                        className="ri-share-line text-2xl text-white"></i></div>
                                    <div className="text-4xl font-bold text-gray-300 text-center">02</div>
                                    </div>
                                    <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('step2_title')}</h3>
                                    <p className="text-lg text-gray-600 leading-relaxed">{t('step2_desc')}</p>
                                    </div>
                                </div>
                            </div>
                            <div
                            className="hidden md:block absolute top-1/2 -right-8 w-16 h-0.5 bg-gradient-to-r from-[#603494] to-transparent transform -translate-y-1/2 z-10">
                            </div>
                        </div>
                        <div className="relative group">
                            <div
                            className="bg-gray-50 rounded-3xl p-8 hover:bg-white hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                            <div className="h-48 mb-8 rounded-2xl overflow-hidden">
                                <img alt="Lancez la session"
                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                src="/hero-sect11.jpg" />
                            </div>
                            <div className="flex items-start gap-6">
                                <div className="flex-shrink-0">
                                <div className="w-16 h-16 flex items-center justify-center bg-yellow-500 rounded-2xl shadow-lg mb-4"><i
                                    className="ri-play-line text-2xl text-white"></i></div>
                                <div className="text-4xl font-bold text-gray-300 text-center">03</div>
                                </div>
                                <div className="flex-1">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('step3_title')}</h3>
                                <p className="text-lg text-gray-600 leading-relaxed">{t('step3_desc')}</p>
                                </div>
                            </div>
                            </div>
                            <div
                            className="hidden md:block absolute top-1/2 -right-8 w-16 h-0.5 bg-gradient-to-r from-[#603494] to-transparent transform -translate-y-1/2 z-10">
                            </div>
                        </div>
                        <div className="relative group">
                            <div
                            className="bg-gray-50 rounded-3xl p-8 hover:bg-white hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                            <div className="h-48 mb-8 rounded-2xl overflow-hidden">
                                <img alt="Analysez les résultats"
                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                    src="/hero-sect12.jpg" />
                            </div>
                            <div className="flex items-start gap-6">
                                <div className="flex-shrink-0">
                                <div className="w-16 h-16 flex items-center justify-center bg-red-500 rounded-2xl shadow-lg mb-4"><i
                                    className="ri-bar-chart-line text-2xl text-white"></i></div>
                                <div className="text-4xl font-bold text-gray-300 text-center">04</div>
                                </div>
                                <div className="flex-1">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('step4_title')}</h3>
                                <p className="text-lg text-gray-600 leading-relaxed">{t('step4_desc')}</p>
                                </div>
                            </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="text-center mt-20">
                    <div className="bg-gradient-to-r from-[#603494] to-green-500 rounded-3xl p-12 text-white max-w-4xl mx-auto">
                    <h3 className="text-3xl font-bold mb-6">{t('cta_title')}</h3>
                    <p className="text-xl mb-8 text-gray-100">{t('cta_subtitle')}</p><button
                        className="bg-white text-[#603494] px-12 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer whitespace-nowrap"><i
                        className="ri-rocket-line text-xl mr-3"></i>{t('cta_button')}</button>
                    </div>
                </div>
                </div>
            </section>
            <section className="px-8 md:px-20 py-16 md:py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8">{t('use_cases')}<span
                            className="text-[#603494]">{t('use_cases2')}</span></h2>
                        <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">{t('use_cases_desc')}</p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
                        <div
                        className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                            <div className="h-64 overflow-hidden">
                                <img alt="Éducation"
                                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                                src="/hero-sect13.jpg" />
                            </div>
                            <div className="p-8">
                                <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 flex items-center justify-center bg-blue-500 rounded-2xl shadow-lg"><i
                                    className="ri-graduation-cap-line text-2xl text-white"></i></div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900">{t('education')}</h3>
                                    <p className="text-lg text-gray-500">{t('education_desc')}</p>
                                </div>
                                </div>
                                <p className="text-lg text-gray-600 mb-6 leading-relaxed">{t('education_details')}</p>
                                <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                    className="text-gray-700">{t('real_time_eval')}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                    className="text-gray-700">{t('student_engagement')}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span className="text-gray-700">
                                    {t('individual_tracking')}
                                    </span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                    className="text-gray-700">{t('gamification')}</span>
                                </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                            <div className="h-64 overflow-hidden">
                                <img alt="Entreprise"
                                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                                    src="/hero-sect14.jpg" />
                            </div>
                            <div className="p-8">
                                <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 flex items-center justify-center bg-green-500 rounded-2xl shadow-lg"><i
                                    className="ri-building-line text-2xl text-white"></i></div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900">{t('enterprise')}</h3>
                                    <p className="text-lg text-gray-500">{t('enterprise_desc')}</p>
                                </div>
                                </div>
                                <p className="text-lg text-gray-600 mb-6 leading-relaxed">{t('enterprise_details')}</p>
                                <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div>
                                    <span className="text-gray-700">
                                        {t('staff_training')}
                                    </span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                    className="text-gray-700">{t('skills_eval')}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span className="text-gray-700">Team
                                    building innovant</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                    className="text-gray-700">Onboarding gamifié</span>
                                </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                            <div className="h-64 overflow-hidden">
                                <img alt="Événements"
                                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                                    src="/hero-sect15.jpg" />
                            </div>
                            <div className="p-8">
                                <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 flex items-center justify-center bg-yellow-500 rounded-2xl shadow-lg"><i
                                    className="ri-calendar-event-line text-2xl text-white"></i></div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900">{t('events')}</h3>
                                    <p className="text-lg text-gray-500">{t('events_desc')}</p>
                                </div>
                                </div>
                                <p className="text-lg text-gray-600 mb-6 leading-relaxed">{t('events_details')}</p>
                                <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div>
                                    <span className="text-gray-700">
                                        {t('interactive_events')}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                    className="text-gray-700">{t('virtual_events')}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                    className="text-gray-700">{t('briseglace')}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                    className="text-gray-700">{t('memorisationcle')}</span>
                                </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                            <div className="h-64 overflow-hidden">
                                <img alt="Divertissement"
                                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                                    src="/hero-sect16.jpg" />
                            </div>
                            <div className="p-8">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 flex items-center justify-center bg-red-500 rounded-2xl shadow-lg"><i
                                        className="ri-gamepad-line text-2xl text-white"></i></div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900">{t('entertainment')}</h3>
                                        <p className="text-lg text-gray-500">{t('entertainment_desc')}</p>
                                    </div>
                                    </div>
                                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">{t('entertainment_details')}</p>
                                    <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span className="text-gray-700">
                                            {t('interactive_games')}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div>
                                        <span className="text-gray-700">{t('family_games')}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span
                                        className="text-gray-700">{t('social_animate')}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-[#603494] rounded-full flex-shrink-0"></div><span className="text-gray-700">{t('defi_games')}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-20 text-center">
                        <div className="bg-white rounded-3xl p-12 shadow-lg max-w-4xl mx-auto">
                        <h3 className="text-3xl font-bold text-gray-900 mb-6">{t('usage_case')}</h3>
                        <p className="text-xl text-gray-600 mb-8">{t('usage_case_desc')}</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center"><button
                            className="bg-[#603494] text-white px-8 py-4 rounded-full font-bold hover:bg-[#4a2773] transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer whitespace-nowrap"><i
                                className="ri-customer-service-line text-xl mr-3"></i>{t('contact_us')}</button><button
                            className="border-2 border-[#603494] text-[#603494] px-8 py-4 rounded-full font-bold hover:bg-[#603494] hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer whitespace-nowrap"><i
                                className="ri-book-line text-xl mr-3"></i>{t('documentation')}</button></div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="px-8 md:px-20 py-16 md:py-24 bg-purple-100">
                <div className="container mx-auto px-6">
                    <div
                        className="mt-20 bg-gradient-to-r from-[#603494] via-blue-500 to-green-500 rounded-3xl p-12 text-center text-white max-w-5xl mx-auto">
                        <div className="mb-8">
                        <div className="flex items-center justify-center gap-2 mb-4"><i
                            className="ri-star-fill text-yellow-300 text-2xl"></i><i className="ri-star-fill text-yellow-300 text-2xl"></i><i
                            className="ri-star-fill text-yellow-300 text-2xl"></i><i className="ri-star-fill text-yellow-300 text-2xl"></i><i
                            className="ri-star-fill text-yellow-300 text-2xl"></i></div>
                        <p className="text-3xl font-bold mb-2">4.9/5</p>
                        <p className="text-xl text-gray-100">{t('note_text')}</p>
                        </div>
                        <h3 className="text-4xl font-bold mb-6">{t('join_community')}</h3>
                        <p className="text-xl mb-8 text-gray-100 max-w-3xl mx-auto">{t('join_community_desc')}</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center"><button
                            className="bg-white text-[#603494] px-12 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer whitespace-nowrap"><i
                            className="ri-user-add-line text-xl mr-3"></i>{t('join_now')}</button><button
                            className="border-2 border-white text-white px-12 py-4 rounded-full font-bold hover:bg-white hover:text-[#603494] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer whitespace-nowrap"><i
                            className="ri-phone-line text-xl mr-3"></i>{t('ask_demo')}</button></div>
                        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8 text-lg">
                        <div className="flex items-center gap-3"><i className="ri-check-line text-2xl text-green-300"></i>
                            <span>
                                {t('install_easy')}</span></div>
                        <div className="flex items-center gap-3"><i className="ri-check-line text-2xl text-green-300"></i>
                            <span>
                                {t('support_24')}</span></div>
                        <div className="flex items-center gap-3"><i className="ri-check-line text-2xl text-green-300"></i>
                            <span>
                                {t('unlimited_users')}</span></div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer/>
        </div>
   )
}
