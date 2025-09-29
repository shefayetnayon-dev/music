// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { MusicPlayerProvider } from './MusicPlayerContext';
import MusicPlayer from './components/MusicPlayer';
import YouTubeUrlInput from './components/YouTubeUrlInput';


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Music App created by Shefayet Nayon",
  description: "Music",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}>
        <MusicPlayerProvider>
          {/* ourmain navbar */}
          <div className="ourHeader">
            <Navbar></Navbar>
          </div>

          {/* content area */}
          
            {children}
         

          {/* footer area is here */}
          <div className="footerArea">
            <Footer />
          </div>
          
          {/* Music Player */}
          <YouTubeUrlInput />
          <MusicPlayer />
        </MusicPlayerProvider>
      </body>
    </html>
  );
}