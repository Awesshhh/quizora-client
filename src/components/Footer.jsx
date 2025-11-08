"use client";

import React from 'react'

import { useTranslation } from 'react-i18next'
export default function Footer(){

    const { t, i18n } = useTranslation()
    
    return(
        <footer className="bg-gray-800 text-white py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid md:grid-cols-4 gap-8">
                            <div>
                                <img src="/logo_blanc.png" alt="logo quizora" />
                                <p className="text-gray-400">{t("footerp1")}</p>
                            </div>
                            <div>
                                <h5 className="font-bold mb-4">{t("product")}</h5>
                                <ul className="space-y-2 text-gray-400">
                                    <li><a href="#" className="hover:text-white cursor-pointer">{ t("features") }</a></li>
                                    <li><a href="#" className="hover:text-white cursor-pointer">{ t("pricing") }</a></li>
                                    <li><a href="#" className="hover:text-white cursor-pointer">{ t("faq") }</a></li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="font-bold mb-4">{t("community")}</h5>
                                <ul className="space-y-2 text-gray-400">
                                    <li><a href="#" className="hover:text-white cursor-pointer">{ t("forum") }</a></li>
                                    <li><a href="#" className="hover:text-white cursor-pointer">{ t("support") }</a></li>
                                    <li><a href="#" className="hover:text-white cursor-pointer">{ t("blog") }</a></li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="font-bold mb-4">{t("enterprise")}</h5>
                                <ul className="space-y-2 text-gray-400">
                                    <li><a href="#" className="hover:text-white cursor-pointer">{ t("about") }</a></li>
                                    <li><a href="#" className="hover:text-white cursor-pointer">{ t("contact") }</a></li>
                                    <li><a href="#" className="hover:text-white cursor-pointer">{ t("careers") }</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
                            <p>© {t("footerp2")}</p>
                        </div>
                    </div>
                </footer>
    )
}
