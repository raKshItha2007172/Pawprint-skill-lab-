import "./globals.css";
import { Bricolage_Grotesque } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import Navbar from "@/components/Navbar";

const font = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-main" });

export const metadata = {
  title: "Pawprint – NGO Impact Dashboard",
  description: "Track, visualise and report the impact of animal welfare work.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${font.variable} font-sans`}>
        <AppProvider>
          <Navbar />
          <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
        </AppProvider>
      </body>
    </html>
  );
}
