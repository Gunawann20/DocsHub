import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ThemeRegistry from "./ThemeRegistry";
import AuthProvider from "@/components/providers/AuthProvider";
import { NotificationProvider } from "@/context/NotificationContext";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DOCS HUB - Multi-App Documentation Platform",
  description: "Technical documentation for everything.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <style>{`
          .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
          }
        `}</style>
      </head>
      <body
        className={`${inter.className} min-h-screen flex flex-col antialiased`}
        style={{ backgroundColor: '#faf8ff' }}
        suppressHydrationWarning
      >
        <AuthProvider>
          <NotificationProvider>
            <ThemeRegistry>
              {children}
            </ThemeRegistry>
          </NotificationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
