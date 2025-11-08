"use client";

// src/components/Header.jsx
import React from 'react'
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { t, i18n } = useTranslation()
  const router = useRouter();
  return (

    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-lg">
      <div className="w-full mx-auto px-2 sm:px-6 lg:px-[5rem]">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <img src="/logo.png" alt="" width={120} />
          </Link>

          {/* Menu navigation */}
          <nav className="hidden md:flex items-center space-x-8 ml-2 mr-2">
            {[
              { href: "/discover", icon: "ri-compass-line", label: "discover" },
              { href: "/pricing", icon: "ri-price-tag-3-line", label: "pricing" },
              { href: "/enterprise", icon: "ri-building-line", label: "enterprise" },
              { href: "/school", icon: "ri-graduation-cap-line", label: "school" },
              { href: "/student", icon: "ri-user-line", label: "student" },
              { href: "/contact", icon: "ri-mail-line", label: "contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative group inline-flex items-center space-x-2 py-2 font-medium text-gray-700 transition-colors hover:text-[#603494]"
              >
                <i className={`${item.icon} text-lg`} />
                <span>{t(item.label)}</span>

                {/* underline animée */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -bottom-0.5 left-0 h-0.5 w-full origin-left scale-x-0 bg-[#603494] transition-transform duration-300 group-hover:scale-x-100"
                />
              </Link>
            ))}
          </nav>


          {/* Actions */}
          <div className="flex space-x-4">
            {isAuthenticated && (<>
              <Link href={`/dashboard/${user.role}`} className="dashboard-link px-6 py-2 bg-[#603494] text-white rounded-full hover:bg-purple-700 transition-all duration-300 whitespace-nowrap">
                <i className="ri-dashboard-line text-lg"></i>
                <span>{t("dashboard")}</span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#603494] group-hover:w-full transition-all duration-300"></div>
              </Link>
              </>)}
            {!isAuthenticated ? (<>
              <Link href="/signin" className="signin-link px-6 py-2 text-[#603494] border-2 border-[#603494] rounded-full hover:bg-[#603494] hover:text-white transition-all duration-300 whitespace-nowrap cursor-pointer">{t("signin")}</Link>
              <Link href="/signup" className="signup-link px-6 py-2 bg-[#603494] text-white rounded-full hover:bg-purple-700 transition-all duration-300 whitespace-nowrap">{t("signup")}</Link>
            </>) : (<button className="px-6 py-2 bg-[#603494] text-white rounded-full hover:bg-purple-700 transition-all duration-300 whitespace-nowrap" onClick={logout}>{t("logout")}</button>)}
          </div>

          <div className="flex items-center gap-3">
            <select className="bg-[#11183a] border border-[#223] rounded-lg px-2 py-1"
              onChange={(e) => {
                const lang = e.target.value;
                localStorage.setItem("lang", lang);
                i18n.changeLanguage(lang);
                document.documentElement.lang = lang;
              }}
              value={i18n.language}
            >
              <option value="fr">FR</option>
              <option value="en">EN</option>
              <option value="es">ES</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  )
}
