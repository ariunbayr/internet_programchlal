import type { ReactNode } from "react";
import Nav from "../components/Nav";
import DarkMode from "../components/DarkMode";
import "./globals.css";

export const metadata = {
  title: "BookMart",
  description: "Номын онлайн дэлгүүр",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="mn">
      <body>
        <DarkMode>
          <Nav />
          <main>{children}</main>
          <footer className="footer">© 2026 BookMart · Ariunbayar</footer>
        </DarkMode>
      </body>
    </html>
  );
}