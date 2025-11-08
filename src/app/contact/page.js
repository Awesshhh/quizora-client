"use client";

import Footer from "../../components/Footer";
import Header from "../../components/Header";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import axios from "axios";

export default function Contact(){
    const [t, i18n] = useTranslation();
    const [openFaqIndex, setOpenFaqIndex] = useState(null);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [category, setCategory] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');


    const toggleFaq = (index) => {
        setOpenFaqIndex(openFaqIndex === index ? null : index);
    };

    const faqData = [
        {
            question: "contacth3",
            answer: "contactp9"
        },
        {
            question: "contacth4",
            answer: "contactp10"
        },
        {
            question: "contacth5",
            answer: "contactp1"
        },
        {
            question: "contacth6",
            answer: "contactp12"
        },
        {
            question: "contacth7",
            answer: "contactp13"
        },
        {
            question: "contacth8",
            answer: "contactp14"
        },
        {
            question: "contacth9",
            answer: "contactp15"
        }
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        try {
            await axios.post("http://localhost:4000/api/contact", data);
            setSuccess("Message envoyé avec succès !");
        } catch (err) {
            console.error("Erreur d'envoi :", err);
            setError(err.response?.data || err.message); 
        }
    };


    return(
        <div className="h-screen bg-white overflow-y-auto">
            <Header/>
            <section className="bg-gradient-to-br from-[#603494] to-[#4a2773] text-white py-8 px-4 md:px-20 md:py-20">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 mt-10">{t('contactus')}</h1>
                    <p className="text-xl text-purple-100 max-w-2xl mx-auto">{t('contactp1')}</p>
                </div>
            </section>

            <section className="py-8 px-4 md:px-20 md:py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="bg-white rounded-2xl shadow-lg p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('sendmsg')}</h2>
                            <form className="space-y-6" id="contact" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">{t('name')} *</label>
                                        <input id="name" required
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 text-gray-900 rounded-lg focus:border-transparent text-sm"
                                            placeholder="Votre nom" type="text" name="name" />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">{t('email')} *</label>
                                        <input
                                            id="email" required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 text-gray-900 rounded-lg focus:border-transparent text-sm"
                                            placeholder="votre@email.com" type="email" name="email" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">{t('category')} *</label>
                                    <div className="relative">
                                        <select id="category" name="category"
                                            value={category}
                                            onChange={(e) => setCategory(e.target.value)}
                                            className="w-full px-4 py-3 pr-8 border border-gray-300 text-gray-900 rounded-lg focus:border-transparent text-sm appearance-none bg-white">
                                            <option value="">{t('categoryselect')}</option>
                                            <option value="Support technique">{t('support')}</option>
                                            <option value="Question sur les tarifs">{t('pricingtext')}</option>
                                            <option value="Partenariat">{t('partenariat')}</option>
                                            <option value="Suggestion d'amélioration">{t('suggestion')}</option>
                                            <option value="Problème de compte">{t('problem')}</option>
                                            <option value="Autre">{t('other')}</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none"><i
                                            className="ri-arrow-down-s-line text-gray-400"></i>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">{t('subject')} *</label>
                                    <input
                                        id="subject" required
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 text-gray-900 rounded-lg focus:border-transparent text-sm"
                                        placeholder="Résumez votre demande" type="text" name="subject" />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">{t('message')} *</label>
                                    <textarea
                                        id="message" name="message" required rows="6" maxLength="500"
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        className="w-full px-4 py-3 border text-gray-900 border-gray-300 rounded-lg focus:border-transparent text-sm resize-none"
                                        placeholder="Décrivez votre demande en détail...">
                                    </textarea>
                                    <p className="text-xs text-gray-500 mt-1">0/500 {t('characters')}</p>
                                </div>
                                {error && <ErrorText errors={error} />}
                                {success && <SuccessText success={success} />}
                                <button type="submit"
                                        className="whitespace-nowrap cursor-pointer font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 bg-[#603494] text-white hover:bg-[#4a2773] shadow-lg hover:shadow-xl px-6 py-3 text-base w-full">
                                        <i className="ri-send-plane-line mr-2"></i>
                                        {t('send')}
                                </button>
                            </form>
                        </div>
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('contactinfo')}</h2>
                                <p className="text-gray-600 mb-8">{t('contacttext')}</p>
                            </div>
                                <div className="space-y-6">
                                <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                                    <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-gray-50 text-blue-600"><i
                                        className="ri-mail-line text-xl"></i></div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-900 mb-1">{t('email')}</h3>
                                        <p className="text-sm text-gray-600 mb-2">{t('emailtext')}</p><a href="mailto:contact@quizora.com"
                                        className="text-[#603494] hover:text-[#4a2773] font-medium transition-colors cursor-pointer">contact@quizora.com</a>
                                    </div>
                                    </div>
                                </div>
                                <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                                    <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-gray-50 text-green-600"><i
                                        className="ri-phone-line text-xl"></i></div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-900 mb-1">{t('phone')}</h3>
                                        <p className="text-sm text-gray-600 mb-2">{t('phonetext')}</p><a href="tel:+33123456789"
                                        className="text-[#603494] hover:text-[#4a2773] font-medium transition-colors cursor-pointer">+33 1 23 45
                                        67 89</a>
                                    </div>
                                    </div>
                                </div>
                                <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                                    <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-gray-50 text-purple-600"><i
                                        className="ri-chat-3-line text-xl"></i></div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-900 mb-1">{t('livechat')}</h3>
                                        <p className="text-sm text-gray-600 mb-2">{t('livetext')}</p>
                                        <p className="text-gray-900 font-medium whitespace-pre-line">{t('livetext2')}</p>
                                    </div>
                                    </div>
                                </div>
                                <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                                    <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-gray-50 text-red-600"><i
                                        className="ri-map-pin-line text-xl"></i></div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-900 mb-1">{t('address')}</h3>
                                        <p className="text-sm text-gray-600 mb-2">{t('addresstext')}</p>
                                        <p className="text-gray-900 font-medium whitespace-pre-line">123 Avenue de l'Innovation
                                        75001 Paris, France</p>
                                    </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gradient-to-r from-[#603494] to-[#4a2773] rounded-xl p-6 text-white">
                                <h3 className="text-lg font-semibold mb-4">{t('followus')}</h3>
                                <p className="text-purple-100 mb-6">{t('followustext')}</p>
                                <div className="flex space-x-3">
                                    <a href="#"
                                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-500 hover:bg-blue-600 transition-colors cursor-pointer"
                                    title="Twitter"><i className="ri-twitter-fill"></i></a><a href="#"
                                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-700 hover:bg-blue-800 transition-colors cursor-pointer"
                                    title="LinkedIn"><i className="ri-linkedin-fill"></i></a><a href="#"
                                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer"
                                    title="Facebook"><i className="ri-facebook-fill"></i></a><a href="#"
                                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-pink-600 hover:bg-pink-700 transition-colors cursor-pointer"
                                    title="Instagram"><i className="ri-instagram-fill"></i></a>
                                </div>
                            </div>
                            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                                <div className="flex items-start space-x-3">
                                    <div className="w-8 h-8 flex items-center justify-center"><i className="ri-time-line text-yellow-600 text-xl"></i>
                                    </div>
                                    <div>
                                    <h3 className="font-semibold text-gray-900 mb-2">{t('openinghours')}</h3>
                                    <div className="space-y-1 text-sm text-gray-600">
                                        <p>{t('contactp2')}</p>
                                        <p>{t('contactp3')}</p>
                                        <p>{t('contactp4')}</p>
                                        <p className="text-yellow-700 font-medium mt-2">{t('contactp5')}</p>
                                    </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-8 px-4 md:px-20 md:py-20 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{t('contacth2')}</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t('contactp6')}</p>
                    </div>
                    <div className="max-w-4xl mx-auto">
                        <div className="space-y-4">
                            {faqData.map((item, index) => (
                                <div className="bg-gray-50 border border-gray-200 rounded-xl overflow-hidden">
                                    <button
                                        onClick={() => toggleFaq(index)}
                                        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors cursor-pointer">
                                        <h3 className="font-semibold text-gray-900 pr-4">{t(item.question)}</h3>
                                        <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                                           <i className={`ri-${openFaqIndex === index ? 'subtract' : 'add'}-line text-[#603494] text-xl`}></i>
                                        </div>
                                    </button>
                                    {openFaqIndex === index && (
                                        <div className="px-6 pb-4">
                                            <div className="border-t border-gray-200 pt-4">
                                                <p className="text-gray-600 leading-relaxed">{t(item.answer)}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="text-center mt-12">
                        <p className="text-gray-600 mb-4">{t('contactp7')}</p>
                        <a href="#contact-form"
                            className="inline-flex items-center bg-[#603494] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#4a2773] transition-colors cursor-pointer whitespace-nowrap">
                                <i className="ri-question-line mr-2"></i>
                                {t('contactp8')}
                        </a>
                    </div>
                </div>
            </section>

            <section className="py-8 px-4 md:px-20 md:py-16 bg-[#603494] text-white">
                <div className="container mx-auto px-6 text-center">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold mb-6">{t('helptext')}</h2>
                        <p className="text-lg text-purple-100 mb-8">{t('helptext2')}</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="#"  className="bg-white text-[#603494] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap">
                               {t('helptext3')}</a>
                            <a href="#" className="border border-purple-300 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors cursor-pointer whitespace-nowrap">
                                {t('joincommunity')}</a>
                        </div>
                    </div>
                </div>
            </section>
            <Footer/>
        </div>
    )
}

function ErrorText ({ errors }) {
      if (!errors) return null;
      return (
        <div className='text-red-500 text-center bg-red-100 py-2 px-4 rounded-lg w-full'>
          {errors}
        </div>
      );
};
function SuccessText ({ success }) {
      if (!success) return null;
      return (
        <div className='text-green-500 text-center bg-green-100 py-2 px-4 rounded-lg w-full'>
          {success}
        </div>
      );
};