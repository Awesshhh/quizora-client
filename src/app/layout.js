// src/app/layout.js
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "../context/AuthContext";
import LanguageClient from "./language-client"; // wrapper client

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Quizora",
  description: "Créer, partager et jouer à des quiz interactifs. Quizora est la plateforme de quiz la plus avancée du monde. Créez des quizzes interactifs captivants et engagez votre audience. Lancer des sessions de lives, Jouer en mode équipe.",
  icons: {
    icon: "/favicon.png",             // favicon par défaut
    shortcut: "/favicon.png",
  },
};

export default function RootLayout({ children }) {

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="icon"
          href="/favicon.png"
          type="image/png"
          sizes="32x32"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-hidden`}
      >
        <LanguageClient>{children}</LanguageClient>
      </body>
    </html>
  );
}
