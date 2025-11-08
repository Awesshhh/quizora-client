"use client";

import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { useTranslation } from 'react-i18next'


export default function Pricing(){
  const { t } = useTranslation();
  const [activeAnnual, setActiveAnnual] = useState(false);
  const [enterpriseTable, setEnterpriseTable] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  function toggleAnnual(){
    setActiveAnnual(!activeAnnual)
  }

  function toggleEnterprise(){
    setEnterpriseTable(!enterpriseTable)
  }

  const toggleFaq = (index) => {
      setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const faqData = [
      {
          question: "faqQ1",
          answer: "faqA1"
      },
      {
          question: "faqQ2",
          answer: "faqA2"
      },
      {
          question: "faqQ3",
          answer: "faqA3"
      },
      {
          question: "faqQ4",
          answer: "faqA4"
      },
      {
          question: "faqQ5",
          answer: "faqA5"
      },
      {
          question: "faqQ6",
          answer: "faqA6"
      },
      {
          question: "faqQ7",
          answer: "faqA7"
      },
      {
          question: "faqQ8",
          answer: "faqA8"
      }
  ];


  
  return (
      <div className="h-screen bg-white overflow-y-auto">
          <Header/>

          <section className="bg-gradient-to-br from-[#603494] to-[#4a2773] text-white pt-32 pb-20">
              <div className="container mx-auto px-6 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('choose_plan')}</h1>
                <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-3xl mx-auto">{t('flexible_options')}</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3"><i
                      className="ri-check-line text-green-300 mr-2"></i><span className="text-sm">{t('free_trial')}</span>
                  </div>
                  <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3"><i
                      className="ri-shield-check-line text-green-300 mr-2"></i><span className="text-sm">{t('guarantee')}</span></div>
                </div>
              </div>
          </section>

          <section className="px-8 md:px-20  py-16 md:py-20 bg-gray-50">
            <div className="container mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('individual_plans')}</h2>
                <p className="text-xl text-gray-600 mb-8">{t('personal_options')}</p>
                <div className="flex items-center justify-center mb-12"><span
                    className="mr-3 text-[#603494] font-semibold">{t('monthly')}</span>
                    <button
                      onClick={() => setActiveAnnual(v => !v)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full p-1 transition-colors
                        ${activeAnnual ? 'bg-[#603494]' : 'bg-gray-300'}`}
                    >
                      <span
                        className={`block h-4 w-4 rounded-full bg-white transition-transform
                          ${activeAnnual ? 'translate-x-5' : 'translate-x-0'}`}
                      />
                    </button>
                    <span className="ml-3 text-gray-500">{t('annual')}</span>
                    <span className="ml-3 bg-green-100 text-green-800 text-sm px-2 py-1 rounded-full">{t('save_17')}</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <div className="relative rounded-2xl p-8 bg-white border border-gray-200 shadow-lg">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{t('basic')}</h3>
                    <p className="text-gray-600 mb-4">{t('perfect_start')}</p>
                    <div className="mb-4"><span className="text-4xl font-bold text-gray-900">0$</span><span
                        className="text-gray-500">{t('per_month')}</span></div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('up_to_5_quizzes')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3">
                      </i><span className="text-gray-700">{t('max_10_participants')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i>
                    <span className="text-gray-700">{t('qcm_true_false')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('live_ranking')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('community_support')}</span></li>
                    <li className="flex items-center"><i className="ri-close-line text-red-400 mr-3"></i><span
                        className="text-gray-500">{t('limited_features')}</span></li>
                    <li className="flex items-center"><i className="ri-close-line text-red-400 mr-3"></i>
                    <span className="text-gray-500">{t('no_advanced_reports')}</span></li>
                  </ul>
                  <button type="button"
                    className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-transparent text-[#603494] border-2 border-[#603494] hover:bg-[#603494] hover:text-white px-6 py-3 text-base w-full whitespace-nowrap">
                    {t('start_free')}</button>
                </div>
                <div className="relative rounded-2xl p-8 bg-white border-2 border-[#603494] shadow-xl transform scale-105">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2"><span
                      className="bg-[#603494] text-white px-4 py-2 rounded-full text-sm font-medium">{t('most_popular')}</span></div>
                  <div className="text-center mb-8">
                    <img src="/premium.png" alt="logo quizora premium" className='mx-auto mb-2' width={150}/>
                    <p className="text-gray-600 mb-4">{t('most_popular')}</p>
                    {!activeAnnual && 
                      <div><span className="text-4xl font-bold text-gray-900">15$</span><span
                          className="text-gray-500">/{t('per_month')}</span>
                      </div>
                    }
                    {activeAnnual &&
                      <>
                      <div className="mb-4"><span className="text-4xl font-bold text-gray-900">150$</span><span
                          className="text-gray-500">/{t('per_year')}</span>
                      </div>
                      <p className="text-sm text-green-600 font-medium">{t('save_30_year')}</p>
                      </>
                    }
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('unlimited_quizzes')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i>
                    <span className="text-gray-700">{t('200_participants')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('advanced_questions')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('multimedia')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('custom_ranking')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('simple_reports')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('team_mode')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('email_support')}</span></li>
                  </ul>
                  {/* Choisir ce plan */}
                  <button type="button" disabled
                    className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-[#603494] text-white hover:bg-[#4a2773] shadow-lg hover:shadow-xl px-6 py-3 text-base w-full whitespace-nowrap">
                    {t('coming_soon')}</button>
                </div>
                <div className="relative rounded-2xl p-8 bg-white border border-gray-200 shadow-lg">
                  <div className="text-center mb-8">
                    <img src="/business.png" alt="logo quizora business" className='mx-auto mb-2' width={150}/>
                    <p className="text-gray-600 mb-4">{t('business')}</p>
                    {!activeAnnual && 
                      <div><span className="text-4xl font-bold text-gray-900">30$</span><span
                          className="text-gray-500">/mois</span>
                      </div>
                    }
                    {activeAnnual &&
                      <>
                      <div className="mb-4"><span className="text-4xl font-bold text-gray-900">300$</span><span
                          className="text-gray-500">{t('per_year')}</span>
                      </div>
                      <p className="text-sm text-green-600 font-medium">{t('save_60_year')}</p>
                      </>
                    }
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('all_premium_plus')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i>
                    <span className="text-gray-700">{t('500_participants')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('shared_bank')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('custom_branding')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('advanced_reports')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('zoom_teams')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('priority_support')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('detailed_analysis')}</span></li>
                  </ul>
                  <button type="button" disabled
                    className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-transparent text-[#603494] border-2 border-[#603494] hover:bg-[#603494] hover:text-white px-6 py-3 text-base w-full whitespace-nowrap">
                    {t('coming_soon')}</button>
                </div>
              </div>
              <div className="text-center mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('education_plans')}</h3>
                <p className="text-gray-600">{t('education_solutions')}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
                  <div className="text-center mb-8">
                    <img src="/etudiant.png" alt="logo quizora etudiant" className='mx-auto mb-2' width={170}/>
                    <p className="text-gray-600 mb-4">{t('student_discount')}</p>
                    {!activeAnnual && 
                      <div><span className="text-4xl font-bold text-gray-900">10$</span><span
                          className="text-gray-500">{t('per_month')}</span>
                      </div>
                    }
                    {activeAnnual &&
                      <>
                      <div className="mb-4"><span className="text-4xl font-bold text-gray-900">100$</span><span
                          className="text-gray-500">{t('per_year')}</span>
                      </div>
                      <p className="text-sm text-green-600 font-medium">{t('save_20_year')}</p>
                      </>
                    }
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i>
                    <span
                        className="text-gray-700">{t('unlimited_quizzes')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i>
                    <span className="text-gray-700">{t('300_participants')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('public_library')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('personal_stats')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('all_advanced_questions')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('email_support')}</span></li>
                  </ul>
                  <button type="button" disabled
                    className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-transparent text-[#603494] border-2 border-[#603494] hover:bg-[#603494] hover:text-white px-6 py-3 text-base w-full whitespace-nowrap">
                    {t('coming_soon')}</button>
                </div>
                <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
                  <div className="text-center mb-8">
                    <img src="/ecole.png" alt="logo quizora ecole" className='mx-auto mb-2' width={170}/>
                    <p className="text-gray-600 mb-4">{t('school_management')}</p>
                    {!activeAnnual && 
                      <div><span className="text-4xl font-bold text-gray-900">40$</span><span
                          className="text-gray-500">{t('per_month')}</span>
                      </div>
                    }
                    {activeAnnual &&
                      <>
                      <div className="mb-4"><span className="text-4xl font-bold text-gray-900">400$</span><span
                          className="text-gray-500">{t('per_year')}</span>
                      </div>
                      <p className="text-sm text-green-600 font-medium">{t('save_80_year')}</p>
                      </>
                    }
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i>
                    <span className="text-gray-700">{t('150_per_class')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('class_management')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('collaborative_quizzes')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('detailed_reports')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('homework_mode')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('multi_teachers')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('admin_dashboard')}</span></li>
                  </ul>
                  <button type="button" disabled
                    className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-transparent text-[#603494] border-2 border-[#603494] hover:bg-[#603494] hover:text-white px-6 py-3 text-base w-full whitespace-nowrap">
                    {t('coming_soon')}</button>
                </div>
                <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
                  <div className="text-center mb-8">
                    <img src="/kids.png" alt="logo quizora kids" className='mx-auto mb-2' width={170}/>
                    <p className="text-gray-600 mb-4">{t('kids_special')}</p>
                    {!activeAnnual && 
                      <div><span className="text-4xl font-bold text-gray-900">35$</span><span
                          className="text-gray-500">{t('per_month')}</span>
                      </div>
                    }
                    {activeAnnual &&
                      <>
                      <div className="mb-4"><span className="text-4xl font-bold text-gray-900">350$</span><span
                          className="text-gray-500">{t('per_year')}</span>
                      </div>
                      <p className="text-sm text-green-600 font-medium">{t('save_70_year')}</p>
                      </>
                    }
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('fun_interface')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('pre_made_quizzes')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i>
                    <span className="text-gray-700">{t('100_participants')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('custom_avatars')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('parental_control')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('safe_content')}</span></li>
                    <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                        className="text-gray-700">{t('virtual_rewards')}</span></li>
                  </ul>
                  <button type="button" disabled
                    className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-transparent text-[#603494] border-2 border-[#603494] hover:bg-[#603494] hover:text-white px-6 py-3 text-base w-full whitespace-nowrap">
                    {t('coming_soon')}</button>
                </div>
              </div>
            </div>
          </section>

          <section className="px-8 md:px-20  py-16 md:py-20 bg-white">
            <div className="container mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('enterprise_solutions')}</h2>
                <p className="text-xl text-gray-600 mb-8">{t('enterprise_tools')}</p>
                <div className="flex items-center justify-center gap-4">
                  <div className="flex items-center bg-blue-50 rounded-full px-4 py-2"><i
                      className="ri-team-line text-blue-600 mr-2"></i><span className="text-sm text-blue-800">{t('per_presenter')}</span></div>
                  <div className="flex items-center bg-green-50 rounded-full px-4 py-2"><i
                      className="ri-infinite-line text-green-600 mr-2"></i><span className="text-sm text-green-800">{t('unlimited_participants')}
                      </span></div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <div className="relative rounded-2xl bg-white shadow-lg border-2 border-blue-200 ">
                  <div className="text-center mb-8">
                    <div className='mb-4 bg-primary w-full h-full rounded-t-2xl flex items-center justify-center p-4'>
                      <h3 className="text-2xl font-bold text-white mb-2">{t('enterprise_starter')}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{t('ideal_start')}</p>
                    <div className="mb-2"><span className="text-4xl font-bold text-gray-900">10$</span><span
                        className="text-gray-500">{t('per_presenter_month')}</span></div>
                    <p className="text-sm text-gray-500">{t('monthly_billing')}</p>
                  </div>
                  <div className='p-8'>
                      <ul className="space-y-3 mb-8">
                        <li className="flex items-center">
                          <i className="ri-check-line text-green-500 mr-3"></i>
                          <span className="text-gray-700">{t('50_participants')}</span></li>
                        <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                            className="text-gray-700">{t('interactive_quizzes')}</span></li>
                        <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                            className="text-gray-700">{t('professional_backgrounds')}</span></li>
                        <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                            className="text-gray-700">{t('custom_themes')}</span></li>
                        <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                            className="text-gray-700">{t('basic_reports')}</span></li>
                        <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                            className="text-gray-700">{t('email_support')}</span></li>
                    </ul>
                    <button type="button"
                      className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-transparent text-[#603494] border-2 border-[#603494] hover:bg-[#603494] hover:text-white px-6 py-3 text-base w-full whitespace-nowrap">{t('coming_soon')}</button>
                  </div>
                </div>
                <div className="relative rounded-2xl bg-white shadow-lg border-2 border-[#603494] transform scale-105">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2"><span
                      className="bg-purple-800 text-white px-4 py-2 rounded-full text-sm font-medium">{t('recommended')}</span>
                  </div>
                  <div className="text-center mb-8">
                    <div className='mb-4 bg-primary w-full h-full rounded-t-2xl flex items-center justify-center p-4'>
                       <h3 className="text-2xl font-bold text-white mb-2">{t('enterprise_standard')}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{t('most_complete')}</p>
                    <div className="mb-2"><span className="text-4xl font-bold text-gray-900">20$</span><span
                        className="text-gray-500">{t('per_presenter_month')}</span></div>
                    <p className="text-sm text-gray-500">{t('monthly_billing')}</p>
                  </div>
                  <div className='p-8'>
                    <ul className="space-y-3 mb-8">
                      <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i>
                      <span className="text-gray-700">{t('200_participants_max')}</span></li>
                      <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                          className="text-gray-700">{t('polls_brainstorm')}</span></li>
                      <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                          className="text-gray-700">{t('google_import')}</span></li>
                      <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                          className="text-gray-700">{t('live_qna')}</span></li>
                      <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                          className="text-gray-700">{t('pro_themes')}</span></li>
                      <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                          className="text-gray-700">{t('intermediate_analysis')}</span></li>
                      <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                          className="text-gray-700">{t('')}</span></li>
                    </ul>
                    <button type="button"
                      className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-[#603494] text-white hover:bg-[#4a2773] shadow-lg hover:shadow-xl px-6 py-3 text-base w-full whitespace-nowrap">{t('coming_soon')}</button>
                  </div>
                </div>
                <div className="relative rounded-2xl bg-white shadow-lg border-2 border-purple-200 ">
                  <div className="text-center mb-8">
                    <div className='mb-4 bg-primary w-full h-full rounded-t-2xl flex items-center justify-center p-4'>
                       <h3 className="text-2xl font-bold text-white mb-2">{t('enterprise_pro')}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{t('premium_solution')}</p>
                    <div className="mb-2"><span className="text-4xl font-bold text-gray-900">40$</span><span
                        className="text-gray-500">{t('per_presenter_month')}</span></div>
                    <p className="text-sm text-gray-500">{t('monthly_billing')}</p>
                  </div>
                  <div className='p-8'>
                    <ul className="space-y-3 mb-8">
                      <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                          className="text-gray-700">{t('1000_participants_max')}</span></li>
                      <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                          className="text-gray-700">{t('cloud_words')}</span></li>
                      <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                          className="text-gray-700">{t('qr_moderated')}</span></li>
                      <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                          className="text-gray-700">{t('eng_analysis')}</span></li>
                      <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                          className="text-gray-700">{t('certificate_learn')}</span></li>
                      <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                          className="text-gray-700">{t('ia_generate')}</span></li>
                      <li className="flex items-center"><i className="ri-check-line text-green-500 mr-3"></i><span
                          className="text-gray-700">{t('24_hour_support')}</span></li>
                    </ul><button type="button"
                      className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-transparent text-[#603494] border-2 border-[#603494] hover:bg-[#603494] hover:text-white px-6 py-3 text-base w-full whitespace-nowrap">{t('coming_soon')}</button>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-[#603494] to-[#4a2773] rounded-2xl p-8 text-center text-white">
                <h3 className="text-2xl font-bold mb-4">{t('custom_solution')}</h3>
                <p className="text-purple-100 mb-6 max-w-2xl mx-auto">{t('custom_solution_description')}</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button type="button"
                    className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-transparent text-[#603494] border-2 border-[#603494] hover:bg-[#603494] px-6 py-3 text-base text-white border-white hover:bg-white hover:text-[#603494] whitespace-nowrap">
                      {t('devis_ask')}
                  </button>
                  <button type="button"
                    className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-[#603494] text-primary hover:bg-[#4a2773] shadow-lg hover:shadow-xl px-6 py-3 text-base bg-white hover:bg-gray-100 whitespace-nowrap">
                      {t('demo_planning')}
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="px-8 md:px-20  py-16 md:py-20 bg-gray-50">
            <div className="container mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('compare.title')}</h2>
                <p className="text-xl text-gray-600 mb-8">{t('compare.subtitle')}</p>
                <div className="flex justify-center mb-12">
                  <div className="bg-white rounded-full p-1 shadow-md">
                    <button
                      onClick={() => setEnterpriseTable(false)}
                      className={`px-6 py-3 rounded-full font-medium transition-all whitespace-nowrap
                        ${!enterpriseTable ? 'bg-[#603494] text-white shadow-md' : 'text-gray-600 hover:text-[#603494]'}`}
                    >
                      {t('plans.individual')}
                    </button>
                    <button
                      onClick={() => setEnterpriseTable(true)}
                      className={`px-6 py-3 rounded-full font-medium transition-all whitespace-nowrap
                        ${enterpriseTable ? 'bg-[#603494] text-white shadow-md' : 'text-gray-600 hover:text-[#603494]'}`}
                    >
                      {t('plans.enterprise')}
                    </button>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                  {!enterpriseTable &&
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-4 text-left font-semibold text-gray-900 min-w-[200px]">{t('table.features')}</th>
                          <th className="px-6 py-4 text-center font-semibold text-gray-900 min-w-[120px]">{t('table.basic')}</th>
                          <th className="px-6 py-4 text-center font-semibold text-gray-900 min-w-[120px]">{t('table.premium')}</th>
                          <th className="px-6 py-4 text-center font-semibold text-gray-900 min-w-[120px]">{t('table.business')}</th>
                          <th className="px-6 py-4 text-center font-semibold text-gray-900 min-w-[120px]">{t('table.student')}</th>
                          <th className="px-6 py-4 text-center font-semibold text-gray-900 min-w-[120px]">{t('table.school')}</th>
                          <th className="px-6 py-4 text-center font-semibold text-gray-900 min-w-[120px]">{t('table.kids')}</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-[#603494]/5">
                          <td colSpan="7" className="px-6 py-3">
                            <h4 className="font-semibold text-[#603494] text-lg">{t('sections.quiz')}</h4>
                          </td>
                        </tr>
                        <tr className="border-b border-gray-100 bg-white">
                          <td className="px-6 py-4 font-medium text-gray-900">{t('rows.quizCount')}</td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">5</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">{t('values.unlimited')}</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">{t('values.unlimited')}</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">{t('values.unlimited')}</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">{t('values.unlimited')}</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">{t('values.unlimited')}</span></span></td>
                        </tr>
                        <tr className="border-b border-gray-100 bg-gray-50/50">
                          <td className="px-6 py-4 font-medium text-gray-900">{t('rows.questionTypes')}</td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700">
                                <span className="text-sm font-medium">{t('rows.questionTypesBasic')}</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700">
                                <span className="text-sm font-medium">{t('rows.questionTypesAll')}</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700">
                                <span className="text-sm font-medium">{t('rows.questionTypesAll')}</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700">
                                <span className="text-sm font-medium">{t('rows.questionTypesAll')}</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700">
                                <span className="text-sm font-medium">{t('rows.questionTypesAll')}</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">{t('rows.questionTypesKids')}</span></span></td>
                        </tr>
                        <tr className="border-b border-gray-100 bg-white">
                          <td className="px-6 py-4 font-medium text-gray-900">{t('rows.multimedia')}</td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                        </tr>
                        <tr className="border-b border-gray-100 bg-gray-50/50">
                          <td className="px-6 py-4 font-medium text-gray-900">{t('rows.questionBank')}</td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">{t('rows.predefined')}</span></span></td>
                        </tr>
                        <tr className="bg-[#603494]/5">
                          <td colSpan="7" className="px-6 py-3">
                            <h4 className="font-semibold text-[#603494] text-lg">{t('sections.participants')}</h4>
                          </td>
                        </tr>
                        <tr className="border-b border-gray-100 bg-white">
                          <td className="px-6 py-4 font-medium text-gray-900">{t('rows.maxParticipants')}</td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">10</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">200</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">500</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">300</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">150</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">100</span></span></td>
                        </tr>
                        <tr className="border-b border-gray-100 bg-gray-50/50">
                          <td className="px-6 py-4 font-medium text-gray-900">{t('rows.teamMode')}</td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                        </tr>
                        <tr className="border-b border-gray-100 bg-white">
                          <td className="px-6 py-4 font-medium text-gray-900">{t('rows.classManagement')}</td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                        </tr>
                        <tr className="bg-[#603494]/5">
                          <td colSpan="7" className="px-6 py-3">
                            <h4 className="font-semibold text-[#603494] text-lg">{t('sections.features')}</h4>
                          </td>
                        </tr>
                        <tr className="border-b border-gray-100 bg-white">
                          <td className="px-6 py-4 font-medium text-gray-900">{t('rows.liveRanking')}</td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                        </tr>
                        <tr className="border-b border-gray-100 bg-gray-50/50">
                          <td className="px-6 py-4 font-medium text-gray-900">{t('rows.advancedReports')}</td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">{t('rows.simpleReports')}</span></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                        </tr>
                        <tr className="border-b border-gray-100 bg-white">
                          <td className="px-6 py-4 font-medium text-gray-900">{t('rows.customBranding')}</td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                        </tr>
                        <tr className="border-b border-gray-100 bg-gray-50/50">
                          <td className="px-6 py-4 font-medium text-gray-900">{t('rows.integrations')}</td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                        </tr>
                        <tr className="border-b border-gray-100 bg-white">
                          <td className="px-6 py-4 font-medium text-gray-900">{t('rows.homeworkMode')}</td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                        </tr>
                        <tr className="border-b border-gray-100 bg-gray-50/50">
                          <td className="px-6 py-4 font-medium text-gray-900">{t('rows.parentalControl')}</td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                                className="ri-close-line text-xl"></i></span></td>
                          <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                                className="ri-check-line text-xl"></i></span></td>
                        </tr>
                        <tr className="bg-[#603494]/5">
                          <td colSpan="7" className="px-6 py-3">
                            <h4 className="font-semibold text-[#603494] text-lg">{t('rows.supportType')}</h4>
                          </td>
                        </tr>
                        <tr className="border-b border-gray-100 bg-white">
                          <td className="px-6 py-4 font-medium text-gray-900">{t('rows.supportType')}</td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">{t('rows.supportCommunity')}</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">{t('rows.supportEmail')}</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">{t('rows.supportPriority')}</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">{t('rows.supportEmail')}</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">{t('rows.supportEmail')}</span></span></td>
                          <td className="px-6 py-4 text-center"><span
                              className="inline-flex items-center justify-center text-gray-700"><span
                                className="text-sm font-medium">{t('rows.supportEmail')}</span></span></td>
                        </tr>
                      </tbody>
                    </table>
                  }
                  {enterpriseTable &&
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left font-semibold text-gray-900 min-w-[200px]">{t('table.features')}</th>
                        <th className="px-6 py-4 text-center font-semibold text-gray-900 min-w-[120px]">{t('table.starter')}</th>
                        <th className="px-6 py-4 text-center font-semibold text-gray-900 min-w-[120px]">{t('table.standard')}</th>
                        <th className="px-6 py-4 text-center font-semibold text-gray-900 min-w-[120px]">{t('table.pro')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-[#603494]/5">
                        <td colSpan="4" className="px-6 py-3">
                          <h4 className="font-semibold text-[#603494] text-lg">{t('sections.participants')}</h4>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100 bg-white">
                        <td className="px-6 py-4 font-medium text-gray-900">{t('rows.maxParticipants')}</td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">50</span></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">200</span></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">1000</span></span></td>
                      </tr>
                      <tr className="border-b border-gray-100 bg-gray-50/50">
                        <td className="px-6 py-4 font-medium text-gray-900">{t('rows.sessions')}</td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">1</span></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">3</span></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">{t('values.unlimitedPlural')}</span></span></td>
                      </tr>
                      <tr className="bg-[#603494]/5">
                        <td colSpan="4" className="px-6 py-3">
                          <h4 className="font-semibold text-[#603494] text-lg">{t('sections.features')}</h4>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100 bg-white">
                        <td className="px-6 py-4 font-medium text-gray-900">{t('rows.quizPolls')}</td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                              className="ri-check-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                              className="ri-check-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                              className="ri-check-line text-xl"></i></span></td>
                      </tr>
                      <tr className="border-b border-gray-100 bg-gray-50/50">
                        <td className="px-6 py-4 font-medium text-gray-900">Brainstorming</td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                              className="ri-close-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                              className="ri-check-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                              className="ri-check-line text-xl"></i></span></td>
                      </tr>
                      <tr className="border-b border-gray-100 bg-white">
                        <td className="px-6 py-4 font-medium text-gray-900">{t('cloud_words')}</td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                              className="ri-close-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">{t('table.basic')}</span></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">{t('advanced')}</span></span></td>
                      </tr>
                      <tr className="border-b border-gray-100 bg-gray-50/50">
                        <td className="px-6 py-4 font-medium text-gray-900">{t('live_qna')}</td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                              className="ri-close-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                              className="ri-check-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">{t('moderated')}</span></span></td>
                      </tr>
                      <tr className="border-b border-gray-100 bg-white">
                        <td className="px-6 py-4 font-medium text-gray-900">{t('imported_slide')}</td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                              className="ri-close-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                              className="ri-check-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                              className="ri-check-line text-xl"></i></span></td>
                      </tr>
                      <tr className="border-b border-gray-100 bg-gray-50/50">
                        <td className="px-6 py-4 font-medium text-gray-900">{t('nps_analysis')}</td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                              className="ri-close-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                              className="ri-close-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                              className="ri-check-line text-xl"></i></span></td>
                      </tr>
                      <tr className="border-b border-gray-100 bg-white">
                        <td className="px-6 py-4 font-medium text-gray-900">{t('ia_genaration')}</td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                              className="ri-close-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                              className="ri-close-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                              className="ri-check-line text-xl"></i></span></td>
                      </tr>
                      <tr className="border-b border-gray-100 bg-gray-50/50">
                        <td className="px-6 py-4 font-medium text-gray-900">{t('certificates')}</td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                              className="ri-close-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                              className="ri-close-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                              className="ri-check-line text-xl"></i></span></td>
                      </tr>
                      <tr className="bg-[#603494]/5">
                        <td colSpan="4" className="px-6 py-3">
                          <h4 className="font-semibold text-[#603494] text-lg">{t('personnalisation')}</h4>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100 bg-white">
                        <td className="px-6 py-4 font-medium text-gray-900">{t('custom_brand')}</td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">{t('table.basic')}</span></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">{t('advanced')}</span></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">{t('values.unlimited')}</span></span></td>
                      </tr>
                      <tr className="border-b border-gray-100 bg-gray-50/50">
                        <td className="px-6 py-4 font-medium text-gray-900">{t('branding')}</td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                              className="ri-close-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                              className="ri-check-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                              className="ri-check-line text-xl"></i></span></td>
                      </tr>
                      <tr className="border-b border-gray-100 bg-white">
                        <td className="px-6 py-4 font-medium text-gray-900">{t('presentation_mode')}</td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                              className="ri-close-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                              className="ri-check-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-green-600"><i
                              className="ri-check-line text-xl"></i></span></td>
                      </tr>
                      <tr className="bg-[#603494]/5">
                        <td colSpan="4" className="px-6 py-3">
                          <h4 className="font-semibold text-[#603494] text-lg">{t('support')}</h4>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100 bg-white">
                        <td className="px-6 py-4 font-medium text-gray-900">{t('support')}</td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">{t('rows.supportEmail')}</span></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">{t('rows.supportPriority')}</span></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">{t('24/7_dedicated')}</span></span></td>
                      </tr>
                      <tr className="border-b border-gray-100 bg-gray-50/50">
                        <td className="px-6 py-4 font-medium text-gray-900">{t('formation')}</td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-red-400"><i
                              className="ri-close-line text-xl"></i></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">{t('online')}</span></span></td>
                        <td className="px-6 py-4 text-center"><span className="inline-flex items-center justify-center text-gray-700"><span
                              className="text-sm font-medium">{t('custom')}</span></span></td>
                      </tr>
                    </tbody>
                  </table>
                  }
                </div>
              </div>
              <div className="text-center mt-12">
                <p className="text-gray-600 mb-6">{t('ask_description')}</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center"><button type="button"
                    className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-transparent text-[#603494] border-2 border-[#603494] hover:bg-[#603494] hover:text-white px-6 py-3 text-base whitespace-nowrap">
                      {t('watchvideo')}</button><button type="button"
                    className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-[#603494] text-white hover:bg-[#4a2773] shadow-lg hover:shadow-xl px-6 py-3 text-base whitespace-nowrap">
                      Contacter notre équipe</button></div>
              </div>
            </div>
          </section>

          <section className="px-8 md:px-20  py-16 md:py-20 bg-white">
            <div className="container mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('contacth2')}</h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">{t('tarif_desc_ask')}</p>
              </div>
              <div className="max-w-4xl mx-auto">
                <div className="space-y-4">
                   {faqData.map((item, index) => (
                    <div className="bg-gray-50 rounded-2xl overflow-hidden transition-all duration-200">
                      <button
                        onClick={() => toggleFaq(index)}
                        className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-100 transition-colors duration-200">
                        <h3 className="text-lg font-semibold text-gray-900 pr-4">{t(item.question)}</h3>
                        <div className="flex-shrink-0">
                          <i className={`ri-${openFaqIndex === index ? 'subtract' : 'add'}-line text-[#603494] text-2xl transition-transform duration-200`}></i>
                        </div>
                      </button>
                      {openFaqIndex === index && (
                        <div className="px-8 pb-6">
                          <div className="border-t border-gray-200 pt-4">
                            <p className="text-gray-700 leading-relaxed">{t(item.answer)}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-center mt-16">
                <div className="bg-gradient-to-r from-[#603494] to-[#4a2773] rounded-2xl p-8 text-white max-w-2xl mx-auto">
                  <h3 className="text-2xl font-bold mb-4">{t('other_questions')}</h3>
                  <p className="text-purple-100 mb-6">{t('other_questions_desc')}</p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center"><button
                      className="bg-white text-[#603494] px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap"><i
                        className="ri-chat-3-line mr-2"></i>{t('livechat')}</button><button
                      className="border border-white text-white px-6 py-3 rounded-full font-medium hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"><i
                        className="ri-mail-line mr-2"></i>{t('contact_us')}</button></div>
                </div>
              </div>
            </div>
          </section>

          <Footer/>
      </div>
  )

}
