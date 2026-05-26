"use client";

import { useEffect, useState } from "react";
import "./globals.css";

// Components
import LoadingScreen from "./LoadingScreen";
import Hero from "./Hero";
import About from "./About";
import TechStack from "./TechStack";
import Projects from "./Projects";
import Experience from "./Experience";
import Terminal from "./Terminal";
import Testimonials from "./Testimonials";
import Contact from "./Contact";
import Footer from "./Footer";
import Navigation from "./Navigation";
import MouseGlow from "./MouseGlow";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => setShowContent(true), 500);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0a0a" />
        <meta
          name="description"
          content="Premium 3D Developer Portfolio - Ultra dark futuristic design with cinematic animations"
        />
        <title>Alex Rivera - Premium 3D Portfolio</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Fira+Code:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-dark-primary overflow-x-hidden">
        <main className="relative bg-dark-primary min-h-screen">
          <MouseGlow />
          <Navigation />
          <div
            className={`transition-opacity duration-1000 ${showContent ? "opacity-100" : "opacity-0"}`}
          >
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <Experience />
            <Terminal />
            <Testimonials />
            <Contact />
            <Footer />
          </div>
        </main>
      </body>
    </html>
  );
}
