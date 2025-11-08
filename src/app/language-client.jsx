// src/app/language-client.jsx
"use client";

import { useEffect, useState } from "react";
import I18nProvider from "../lib/I18nProvider";
import { AuthProvider } from "../context/AuthContext";

export default function LanguageClient({ children }) {
  useEffect(() => {
    const lang = localStorage.getItem("lang") || "fr";
    document.documentElement.lang = lang;
  }, []);

  return (
    <I18nProvider>
      <AuthProvider>{children}</AuthProvider>
    </I18nProvider>
  );
}
