"use client";

import { useState, useEffect } from "react";
import { ChevronDown, Plus, Users } from "lucide-react";
import { Header } from "@/components/header";
import LoadingScreen from "@/components/loading-screen";
import {
  AnimatedSection,
  StaggeredChildren,
} from "@/components/animated-section";

// Global text styles with letter-spacing
const globalTextStyle = { letterSpacing: "-4%" };

const faqItems = [
  {
    question: "What is a Finnish wood-fired sauna?",
    answer:
      "A Finnish wood-fired sauna is a traditional sauna heated by burning wood in a stove. It provides authentic heat and the distinctive aroma of burning wood, creating temperatures between 80-100°C with low humidity for the classic Finnish sauna experience.",
  },
  {
    question: "Operating hours?",
    answer:
      "Our saunas are open daily from 06:00 to 23:00. All sessions are drop-in based, so no advance booking is required. Simply arrive during operating hours and enjoy your sauna experience.",
  },
  {
    question: "Expected temperature?",
    answer:
      "Our wood-fired saunas typically reach temperatures between 90-95°C. The temperature can vary slightly depending on how recently the fire was stoked and weather conditions.",
  },
  {
    question: "Anything to bring?",
    answer:
      "We recommend bringing a towel to sit on, water to stay hydrated, and comfortable clothing for before and after. All other amenities including shower facilities are provided on-site.",
  },
  {
    question: "Self-service sauna?",
    answer:
      "Yes, our saunas are self-service. You can stoke the fire yourself to adjust the temperature, add water to the stones for steam, and control your sauna experience. Instructions are provided at each location.",
  },
];

export default function HomePage() {
  const [expandedItems, setExpandedItems] = useState<number[]>([]);
  const [isClient, setIsClient] = useState(false);
  const [currentHusnesImage, setCurrentHusnesImage] = useState(0);
  const [currentKjokkelvikImage, setCurrentKjokkelvikImage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showMainContent, setShowMainContent] = useState(false);

  useEffect(() => {
    setIsClient(true);

    // Check if this is the first visit
    const hasVisited = localStorage.getItem("hasVisitedVestfjord");
    if (!hasVisited) {
      setIsLoading(true);
      localStorage.setItem("hasVisitedVestfjord", "true");
    }
  }, []);

  // Show main content with fade in after transition
  useEffect(() => {
    if (!isTransitioning && !isLoading) {
      const timer = setTimeout(() => {
        setShowMainContent(true);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning, isLoading]);

  // Minimal fade-in on scroll for elements marked with data-fade
  useEffect(() => {
    if (!isClient) return;
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-fade]")
    );
    elements.forEach((el) => {
      el.style.opacity = "0";
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.transition = "opacity 700ms ease-out";
            el.style.opacity = "1";
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isClient]);

  const toggleItem = (index: number) => {
    setExpandedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handleLoadingComplete = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsTransitioning(false);
    }, 800);
  };

  // Show loading screen first
  if (isLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  // Show transition screen
  if (isTransitioning) {
    return (
      <div className="fixed inset-0 bg-[#141007] transition-all duration-800 ease-out animate-fade-in">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <img
              src="/img/logo-vestfjord.png"
              alt="Vestfjord Sauna Logo"
              className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 drop-shadow-2xl opacity-50 transition-all duration-800 ease-out animate-fade-in"
            />
          </div>
        </div>
      </div>
    );
  }

  // Prevent hydration mismatch by not rendering until client
  if (!isClient) {
    return (
      <div
        className={`min-h-screen bg-[#141007] transition-all duration-1000 ease-out ${
          showMainContent ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="relative min-h-screen">
          {/* Видео на заднем фоне */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/videos/Video-main.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10">
            <Header />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen bg-[#141007] transition-all duration-1000 ease-out ${
        showMainContent ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Hero Section */}
      <div className="relative min-h-screen">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/Video-main.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10">
          <Header />

          <main
            className="flex items-center justify-center min-h-screen px-4 pt-20"
            data-fade
          >
            <div className="text-center max-w-4xl">
              <h1
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-1 leading-tight"
                style={{
                  background: "linear-gradient(0deg, #FFF8E4 0%, #FFF8E4 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontFamily: "Maxeville",
                  fontStyle: "normal",
                  fontWeight: 700,
                  lineHeight: "normal",
                  letterSpacing: "-4%",
                }}
              >
                Velkommen til
              </h1>

              <h2
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight"
                style={{
                  background:
                    "linear-gradient(90deg, #EBB82B 0%, #FFEEBF 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontFamily: "Maxeville",
                  fontStyle: "normal",
                  fontWeight: 700,
                  lineHeight: "normal",
                  letterSpacing: "-4%",
                }}
              >
                Vestfjord Sauna
              </h2>

              <p
                className="text-white text-lg md:text-xl mb-12 font-bold"
                style={{ letterSpacing: "-4%" }}
              >
                Traditional warmth by Bergen's fjord.
                <br />
                Reserve today.
              </p>

              <button className="bg-[#ebb82b] hover:bg-[#cb9950] text-[#57401d] px-8 py-4 rounded-lg text-lg font-medium transition-all duration-300 cursor-pointer transform hover:scale-105 hover:shadow-lg">
                Reserver badstue
              </button>
            </div>
          </main>
        </div>
      </div>

      {/* Booking Process Section */}
      <section id="booking" className="bg-[#efebe0] py-20 px-4" data-fade>
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-[#57401d] text-4xl md:text-5xl font-bold text-center mb-16"
            style={globalTextStyle}
          >
            The sauna experience, simplified
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Step 1 */}
            <div className="bg-white rounded-lg p-6 text-center relative transform transition-all duration-300 hover:shadow-lg">
              <div className="absolute -top-3 left-4 w-7 h-7 bg-[#57401d] text-white rounded-full flex items-center justify-center text-sm font-medium">
                1
              </div>
              <div className="mb-4 flex justify-center">
                <img
                  src="/img/bookmark-icon.svg"
                  alt="Bookmark icon"
                  className="w-[54px] h-[54px] text-[#57401d]"
                />
              </div>
              <h3
                className="text-[#57401d] text-2xl font-medium mb-3"
                style={globalTextStyle}
              >
                Book a session
              </h3>
              <div
                className="text-gray-600 space-y-1 text-base max-w-xs mx-auto"
                style={globalTextStyle}
              >
                <p className="leading-relaxed">
                  Choose your sauna and time. Go solo or share — your call. All
                  sessions are drop-in.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-lg p-6 text-center relative transform transition-all duration-300 hover:shadow-lg">
              <div className="absolute -top-3 left-4 w-7 h-7 bg-[#57401d] text-white rounded-full flex items-center justify-center text-sm font-medium">
                2
              </div>
              <div className="mb-4 flex justify-center">
                <img
                  src="/img/pay-icon.svg"
                  alt="Payment icon"
                  className="w-[54px] h-[54px] text-[#57401d]"
                />
              </div>
              <h3
                className="text-[#57401d] text-2xl font-medium mb-3"
                style={globalTextStyle}
              >
                Pay online
              </h3>
              <div
                className="text-gray-600 space-y-1 text-base max-w-xs mx-auto"
                style={globalTextStyle}
              >
                <p className="leading-relaxed">
                  Use Vipps or card. You'll get a confirmation and your entry
                  code by email.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-lg p-6 text-center relative transform transition-all duration-300 hover:shadow-lg">
              <div className="absolute -top-3 left-4 w-7 h-7 bg-[#57401d] text-white rounded-full flex items-center justify-center text-sm font-medium">
                3
              </div>
              <div className="mb-4 flex justify-center">
                <img
                  src="/img/ready-icon.svg"
                  alt="Ready icon"
                  className="w-[54px] h-[54px] text-[#57401d]"
                />
              </div>
              <h3
                className="text-[#57401d] text-2xl font-medium mb-3"
                style={globalTextStyle}
              >
                Enjoy the sauna
              </h3>
              <div
                className="text-gray-600 space-y-1 text-base max-w-xs mx-auto"
                style={globalTextStyle}
              >
                <p className="leading-relaxed">
                  Choose your sauna and time. Go solo or share — your call. All
                  sessions are drop-in.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              className="bg-[#57401d] hover:bg-[#57401d]/90 text-white px-8 py-4 rounded-lg text-lg font-medium transition-all duration-300 cursor-pointer transform hover:shadow-lg"
              style={globalTextStyle}
            >
              Reserver badstue
            </button>
          </div>
        </div>
      </section>

      {/* Sauna Showcase Section */}
      <section
        id="husnes-sauna"
        className="bg-[#131007] relative min-h-screen py-20 px-4 z-0"
        data-fade
      >
        {/* Navigation */}
        <div className="relative z-10 max-w-7xl mx-auto mb-12">
          <div className="flex justify-between items-center">
            <div className="flex items-center text-white"></div>
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Sauna image slider */}
            <div className="relative z-0">
              <div className="relative rounded-lg overflow-hidden bg-gray-900">
                {/* Image container with smooth transitions */}
                <div className="relative w-full h-[400px] md:h-[500px] lg:h-[450px]">
                  <img
                    src="/img/husnes-1.jpg"
                    alt="Husnes Badstue interior"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                      currentHusnesImage === 0 ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <img
                    src="/img/husnes-2.jpg"
                    alt="Husnes Badstue exterior"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                      currentHusnesImage === 1 ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <img
                    src="/img/husnes-3.jpg"
                    alt="Husnes Badstue view"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                      currentHusnesImage === 2 ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>

                {/* Simple navigation buttons */}
                <button
                  onClick={() =>
                    setCurrentHusnesImage((prev) => (prev === 0 ? 2 : prev - 1))
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center text-white transition-all duration-300 z-10 cursor-pointer"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
                <button
                  onClick={() =>
                    setCurrentHusnesImage((prev) => (prev === 2 ? 0 : prev + 1))
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center text-white transition-all duration-300 z-10 cursor-pointer"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>

                {/* Small dots indicator */}
                <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1.5">
                  {[0, 1, 2].map((index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentHusnesImage(index)}
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                        currentHusnesImage === index
                          ? "bg-white scale-125"
                          : "bg-white/40 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Sauna details */}
            <div className="text-white relative">
              {/* Background Logo */}
              <div
                className="absolute pointer-events-none"
                style={{
                  width: "1029.343px", // Increased width more
                  height: "1056.356px", // Increased height more
                  flexShrink: 0,
                  aspectRatio: "27/28",
                  top: "0",
                  right: "0",
                  zIndex: -1,
                }}
              >
                <img
                  src="/img/logo-vestfjord.png"
                  alt="Vestfjord Sauna Logo"
                  className="absolute top-[-160px] rotate-30 right-[-300px] h-[450px] w-auto object-contain opacity-10 pointer-events-none select-none"
                />
              </div>

              <h2 className="text-5xl font-bold mb-8" style={globalTextStyle}>
                Husnes Badstue
              </h2>

              {/* Hours and location */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12,6 12,12 16,14" />
                  </svg>
                  <span style={globalTextStyle}>06:00-23:00</span>
                </div>
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span style={globalTextStyle}>
                    Husnes Båthavn, 5460 Husnes
                  </span>
                </div>
              </div>

              <button
                className="border border-white/30 hover:border-white/50 px-6 py-2 rounded-lg mb-8 transition-colors flex items-center"
                style={globalTextStyle}
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Show location
              </button>

              <p
                className="text-white/80 mb-8 leading-relaxed"
                style={globalTextStyle}
              >
                Enjoy Denne badstuen, a wood-fired sauna reaching 90+°C. This
                self-service sauna. Lets you stoke the fire, heating the room to
                60°C in about 30 minutes, with strong warmth soon after. Located
                by Husnes harbor near the beach, it offers great bathing
                opportunities in the river just in front.
              </p>

              {/* Features grid */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <div className="flex items-center mb-2">
                    <svg
                      className="w-5 h-5 mr-2 text-[#ebb82b]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                      />
                    </svg>
                    <span
                      className="text-[#ebb82b] font-medium"
                      style={globalTextStyle}
                    >
                      Temperature
                    </span>
                  </div>
                  <p className="text-white/80" style={globalTextStyle}>
                    90+°C
                  </p>
                </div>

                <div>
                  <div className="flex items-center mb-2">
                    <svg
                      className="w-5 h-5 mr-2 text-[#ebb82b]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M15 14h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span
                      className="text-[#ebb82b] font-medium"
                      style={globalTextStyle}
                    >
                      Atmosphere
                    </span>
                  </div>
                  <p className="text-white/80" style={globalTextStyle}>
                    Sea-side magic
                  </p>
                </div>

                <div>
                  <div className="flex items-center mb-2">
                    <svg
                      className="w-5 h-5 mr-2 text-[#ebb82b]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                      />
                    </svg>
                    <span
                      className="text-[#ebb82b] font-medium"
                      style={globalTextStyle}
                    >
                      Salt Wall
                    </span>
                  </div>
                  <p className="text-white/80" style={globalTextStyle}>
                    40 kg salt magic!
                  </p>
                </div>

                <div>
                  <div className="flex items-center mb-2">
                    <svg
                      className="w-5 h-5 mr-2 text-[#ebb82b]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                      />
                    </svg>
                    <span
                      className="text-[#ebb82b] font-medium"
                      style={globalTextStyle}
                    >
                      Amenities
                    </span>
                  </div>
                  <p className="text-white/80" style={globalTextStyle}>
                    Shower and fjord
                  </p>
                </div>
              </div>

              <button
                className="bg-[#ebb82b] hover:bg-[#cb9950] text-[#57401d] px-8 py-4 rounded-lg text-lg font-medium transition-all duration-300 cursor-pointer transform hover:scale-105 hover:shadow-lg"
                style={globalTextStyle}
              >
                Reserver badstue
              </button>
            </div>
          </div>

          {/* Next sauna indicator */}
          <div className="text-center mt-16">
            <button
              onClick={() => {
                document.getElementById("kjokkelvik-sauna")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className="group cursor-pointer hover:opacity-80 transition-opacity"
            >
              <p
                className="text-white/60 mb-4 group-hover:text-white/80 transition-colors"
                style={globalTextStyle}
              >
                Next sauna
              </p>
              <svg
                className="w-6 h-6 text-white/60 mx-auto group-hover:text-white/80 group-hover:translate-y-1 transition-all duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Light Sauna Showcase Section */}
      <section
        id="kjokkelvik-sauna"
        className="bg-[#efebe0] relative min-h-screen py-20 px-4 z-0"
        data-fade
      >
        {/* Navigation */}
        <div className="relative z-10 max-w-7xl mx-auto mb-12">
          <div className="flex justify-between items-center">
            <div className="flex items-center text-[#57401d]">
              <span className="text-lg" style={globalTextStyle}>
                Our saunas
              </span>
              <svg
                className="w-4 h-4 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </div>
            <div className="flex items-center text-[#57401d]">
              <span className="text-lg mr-2" style={globalTextStyle}>
                Choose sauna
              </span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Sauna image slider */}
            <div className="relative z-0">
              <div className="relative rounded-lg overflow-hidden bg-gray-900">
                {/* Image container with smooth transitions */}
                <div className="relative w-full h-[400px] md:h-[500px] lg:h-[450px]">
                  <img
                    src="/img/kjokkelvik-1.jpg"
                    alt="Kjøkkelvik badstue interior"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                      currentKjokkelvikImage === 0 ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <img
                    src="/img/kjokkelvik-2.jpg"
                    alt="Kjøkkelvik badstue exterior"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                      currentKjokkelvikImage === 1 ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <img
                    src="/img/kjokkelvik-3.jpg"
                    alt="Kjøkkelvik badstue view"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                      currentKjokkelvikImage === 2 ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <img
                    src="/img/kjokkelvik-4.jpg"
                    alt="Kjøkkelvik badstue details"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                      currentKjokkelvikImage === 3 ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>

                {/* Simple navigation buttons */}
                <button
                  onClick={() =>
                    setCurrentKjokkelvikImage((prev) =>
                      prev === 0 ? 3 : prev - 1
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center text-white transition-all duration-300 z-10 cursor-pointer"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
                <button
                  onClick={() =>
                    setCurrentKjokkelvikImage((prev) =>
                      prev === 3 ? 0 : prev + 1
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center text-white transition-all duration-300 z-10 cursor-pointer"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>

                {/* Small dots indicator */}
                <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1.5">
                  {[0, 1, 2, 3].map((index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentKjokkelvikImage(index)}
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                        currentKjokkelvikImage === index
                          ? "bg-white scale-125"
                          : "bg-white/40 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Sauna details */}
            <div className="text-[#57401d]">
              <h2 className="text-5xl font-bold mb-8" style={globalTextStyle}>
                Kjøkkelvik badstue
              </h2>

              {/* Hours and location */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12,6 12,12 16,14" />
                  </svg>
                  <span style={globalTextStyle}>06:00-23:00</span>
                </div>
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span style={globalTextStyle}>
                    Husnes Båthavn, 5460 Husnes
                  </span>
                </div>
              </div>

              <button
                className="border border-[#57401d]/30 hover:border-[#57401d]/50 text-[#57401d] px-6 py-2 rounded-lg mb-8 transition-colors flex items-center cursor-pointer"
                style={globalTextStyle}
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Show location
              </button>

              <p
                className="text-[#57401d]/80 mb-8 leading-relaxed"
                style={globalTextStyle}
              >
                Enjoy Denne badstuen, a wood-fired sauna reaching 90+°C. This
                self-service sauna. Lets you stoke the fire, heating the room to
                60°C in about 30 minutes, with strong warmth soon after. Located
                by Husnes harbor near the beach, it offers great bathing
                opportunities in the river just in front.
              </p>

              {/* Features grid */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <div className="flex items-center mb-2">
                    <svg
                      className="w-5 h-5 mr-2 text-[#57401D]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                      />
                    </svg>
                    <span
                      className="text-[#57401D] font-medium"
                      style={globalTextStyle}
                    >
                      Temperature
                    </span>
                  </div>
                  <p className="text-[#57401d]/80" style={globalTextStyle}>
                    90+°C
                  </p>
                </div>

                <div>
                  <div className="flex items-center mb-2">
                    <svg
                      className="w-5 h-5 mr-2 text-[#57401D]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M15 14h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span
                      className="text-[#57401D] font-medium"
                      style={globalTextStyle}
                    >
                      Atmosphere
                    </span>
                  </div>
                  <p className="text-[#57401d]/80" style={globalTextStyle}>
                    Sea-side magic
                  </p>
                </div>

                <div>
                  <div className="flex items-center mb-2">
                    <svg
                      className="w-5 h-5 mr-2 text-[#57401D]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                      />
                    </svg>
                    <span
                      className="text-[#57401D] font-medium"
                      style={globalTextStyle}
                    >
                      Salt Wall
                    </span>
                  </div>
                  <p className="text-[#57401d]/80" style={globalTextStyle}>
                    40 kg salt magic!
                  </p>
                </div>

                <div>
                  <div className="flex items-center mb-2">
                    <svg
                      className="w-5 h-5 mr-2 text-[#57401D]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                      />
                    </svg>
                    <span
                      className="text-[#57401D] font-medium"
                      style={globalTextStyle}
                    >
                      Amenities
                    </span>
                  </div>
                  <p className="text-[#57401d]/80" style={globalTextStyle}>
                    Shower and fjord
                  </p>
                </div>
              </div>

              <button
                className="bg-[#57401d] hover:bg-[#846537] text-white px-8 py-4 rounded-lg text-lg font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                style={globalTextStyle}
              >
                Reserver badstue
              </button>
            </div>
          </div>

          {/* Next sauna indicator */}
          <div className="text-center mt-16">
            <button
              onClick={() => {
                document.getElementById("husnes-sauna")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className="group cursor-pointer hover:opacity-80 transition-opacity"
            >
              <p
                className="text-[#57401d]/60 mb-4 group-hover:text-[#57401d]/80 transition-colors"
                style={globalTextStyle}
              >
                Next sauna
              </p>
              <svg
                className="w-6 h-6 text-[#57401d]/60 mx-auto group-hover:text-[#57401d]/80 group-hover:translate-y-1 transition-all duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-[#efebe0] py-20 px-4" data-fade>
        <div className="max-w-4xl mx-auto">
          {/* Navigation indicator */}
          <div className="flex items-center gap-2 text-[#57401d] mb-8">
            <span className="text-sm" style={globalTextStyle}>
              FAQ
            </span>
            <span className="text-sm" style={globalTextStyle}>
              →
            </span>
          </div>

          {/* Header */}
          <div className="text-center mb-16">
            <h1
              className="text-4xl md:text-5xl font-bold text-[#57401d] mb-6"
              style={globalTextStyle}
            >
              Frequently Asked Questions
            </h1>
            <p
              className="text-xl text-[#57401d]/70 leading-relaxed"
              style={globalTextStyle}
            >
              Discover Everything You Need to Know
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-6">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className="bg-white/50 rounded-xl border border-[#57401d]/10 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full flex items-center justify-between py-8 px-6 text-left hover:bg-[#57401d]/5 transition-all duration-300 ease-out"
                >
                  <span
                    className="text-xl text-[#57401d] font-semibold pr-6 leading-relaxed"
                    style={globalTextStyle}
                  >
                    {item.question}
                  </span>
                  <div className="flex-shrink-0">
                    {expandedItems.includes(index) ? (
                      <ChevronDown className="w-6 h-6 text-[#57401d] transform rotate-180 transition-all duration-300 ease-out" />
                    ) : (
                      <Plus className="w-6 h-6 text-[#57401d] transition-all duration-300 ease-out hover:rotate-90" />
                    )}
                  </div>
                </button>

                <div
                  className={`transition-all duration-500 ease-out overflow-hidden ${
                    expandedItems.includes(index)
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 pb-8">
                    <div className="border-t border-[#57401d]/10 pt-6">
                      <p
                        className="text-[#57401d]/80 leading-relaxed text-lg"
                        style={globalTextStyle}
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section id="membership" className="bg-[#131007] py-20 px-6" data-fade>
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[600px] justify-items-center">
            {/* Image */}
            <div className="flex items-center justify-center w-full">
              <img
                src="/img/bli-medlem.png"
                alt="Person enjoying sauna experience"
                className="w-[575px] h-[288px] object-cover rounded-lg shadow-2xl"
              />
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center text-center md:text-left space-y-6">
              <h2
                className="text-4xl md:text-5xl font-light text-white leading-tight"
                style={globalTextStyle}
              >
                Bli medlem i din
                <br />
                lokal badstue
              </h2>

              <div className="space-y-3">
                <p
                  className="text-white/90 text-xl font-medium"
                  style={globalTextStyle}
                >
                  Ubegrenset bruk av badstue!
                </p>
                <p className="text-white/70 text-lg" style={globalTextStyle}>
                  Priser fra:{" "}
                  <span className="text-white font-semibold">415kr/Mnd</span>
                </p>
              </div>

              <div className="pt-4">
                <button className="bg-white text-[#57401d] px-10 py-4 rounded-lg font-medium hover:bg-white/90 transition-all duration-300 flex items-center gap-3 mx-auto md:mx-0 text-lg shadow-lg hover:shadow-lg cursor-pointer transform hover:scale-105">
                  <Users className="w-5 h-5" />
                  Bli medlem
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Natural Therapy Section */}
      <section className="bg-[#efebe0] py-24 px-6" data-fade>
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-10">
              <div
                className="text-sm text-[#57401d] font-medium tracking-wide uppercase"
                style={globalTextStyle}
              >
                Features →
              </div>

              <h2
                className="text-[#57401d] text-4xl md:text-5xl font-bold leading-tight"
                style={globalTextStyle}
              >
                Naturlig terapi
              </h2>

              <div
                className="space-y-8 text-[#57401d] text-lg leading-relaxed"
                style={globalTextStyle}
              >
                <p>
                  Badstue varmer kroppen, øker blodsirkulasjonen og hjelper
                  musklene å slappe av. Kroppen svetter og kvitter seg med
                  avfallsstoffer, og mange opplever dyp avslapning, bedre søvn
                  og redusert stress. Varmen gir en følelse av letthet og ro –
                  både fysisk og mentalt.
                </p>

                <p>
                  Saltrom (haloterapi) innebærer å puste inn mikroskopiske
                  saltpartikler i tørr luft, som kan rense luftveiene og lindre
                  plager som astma, bronkitt og allergier. Det har også vist seg
                  gunstig for huden og kan bidra til bedre balanse i kropp og
                  sinn.
                </p>
              </div>

              <button
                className="border-2 border-[#57401d] text-[#57401d] px-10 py-4 rounded-lg hover:bg-[#57401d] hover:text-[#efebe0] transition-all duration-300 font-medium cursor-pointer transform hover:scale-105 hover:shadow-lg"
                style={globalTextStyle}
              >
                Les mer
              </button>
            </div>

            {/* Right Image */}
            <div className="relative lg:pl-8">
              <video
                src="/videos/video-winter.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-[550px] object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sea Salt Product Section */}
      <section
        className="bg-white py-24 px-6 border-t border-[#57401d]/10"
        data-fade
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Product Video */}
            <div className="relative flex items-center justify-center lg:pr-8">
              <video
                src="/videos/sauna-salt-video.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-[550px] object-cover rounded-lg shadow-lg"
              />
              {/* New Badge */}
              <div className="absolute -top-4 -right-4 bg-[#ebb82b] text-white px-4 py-2 rounded-full text-sm font-medium transform rotate-12">
                New
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-8">
              <h2
                className="text-[#57401d] text-4xl md:text-5xl font-bold leading-tight"
                style={globalTextStyle}
              >
                Hudpleie med havsalt
              </h2>

              <div
                className="space-y-6 text-[#57401d] text-lg leading-relaxed"
                style={globalTextStyle}
              >
                <p>
                  Å bruke salt i badstue gir ikke bare en behagelig opplevelse,
                  men også en naturlig form for hudpleie. Når du skrubber
                  kroppen med mineralsalt i varme omgivelser, fjernes døde
                  hudceller samtidig som blodsirkulasjonen stimuleres.
                  Resultatet er en mykere, jevnere og friskere hud - uten bruk
                  av kunstige tilsetningsstoffer.
                </p>

                <p>
                  Badstuesalt kan også bidra til å rense porene, redusere
                  urenheter og gi huden en lett glød. Den fysiske berøringen av
                  skrubben kombinert med varmen fra badstuen gir en følelse av
                  fornyelse, velvære og indre ro. For mange er det en enkel, men
                  effektiv måte å ta vare på både kropp og sinn.
                </p>
              </div>

              <button
                className="border-2 border-[#57401d] text-[#57401d] px-8 py-4 rounded-lg text-lg font-medium hover:bg-[#57401d] hover:text-white transition-all duration-300 cursor-pointer transform hover:scale-105 hover:shadow-lg"
                style={globalTextStyle}
              >
                Kjøp saunasalt
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="reviews"
        className="bg-[#efebe0] py-24 px-6 relative overflow-hidden mt-20"
        data-fade
      >
        {/* Bokeh effect overlays */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-[#ebb82b]/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#57401d]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-[#ebb82b]/15 rounded-full blur-2xl animate-pulse delay-500"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-0">
          <h2
            className="text-[#57401d] text-4xl md:text-5xl font-bold text-center mb-16"
            style={globalTextStyle}
          >
            Happy Clients
          </h2>

          {/* Testimonials carousel */}
          <div className="relative z-0">
            <div className="flex gap-8 overflow-hidden">
              <div className="flex gap-8 animate-scroll">
                {/* Testimonial 1 */}
                <div className="bg-[#e6e0d2] p-8 rounded-lg shadow-sm border border-[#d4cfc1] min-w-[350px] backdrop-blur-sm">
                  <div className="text-6xl text-[#57401d] mb-4">"</div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ebb82b] to-[#cb9950] flex items-center justify-center text-white font-bold text-lg">
                      GH
                    </div>
                    <span
                      className="text-[#57401d] font-medium"
                      style={globalTextStyle}
                    >
                      Gitte Helen Arborg
                    </span>
                  </div>
                  <p
                    className="text-[#57401d] leading-relaxed"
                    style={globalTextStyle}
                  >
                    Anbefales på det sterkeste! Enkel ankomst, ren og fin badstu
                    med god temperatur 😊
                  </p>
                </div>

                {/* Testimonial 2 */}
                <div className="bg-[#e6e0d2] p-8 rounded-lg shadow-sm border border-[#d4cfc1] min-w-[350px] backdrop-blur-sm">
                  <div className="text-6xl text-[#57401d] mb-4">"</div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#57401d] to-[#846537] flex items-center justify-center text-white font-bold text-lg">
                      GA
                    </div>
                    <span
                      className="text-[#57401d] font-medium"
                      style={globalTextStyle}
                    >
                      Gitte Helen Arborg
                    </span>
                  </div>
                  <p
                    className="text-[#57401d] leading-relaxed"
                    style={globalTextStyle}
                  >
                    Sykt varm og god badstue, kommer definitivt tilbake!🔥😍
                  </p>
                </div>

                {/* Testimonial 3 */}
                <div className="bg-[#e6e0d2] p-8 rounded-lg shadow-sm border border-[#d4cfc1] min-w-[350px] backdrop-blur-sm">
                  <div className="text-6xl text-[#57401d] mb-4">"</div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ebb82b] to-[#cb9950] flex items-center justify-center text-white font-bold text-lg">
                      GA
                    </div>
                    <span
                      className="text-[#57401d] font-medium"
                      style={globalTextStyle}
                    >
                      Gitte Helen Arborg
                    </span>
                  </div>
                  <p
                    className="text-[#57401d] leading-relaxed"
                    style={globalTextStyle}
                  >
                    Beautiful wood-fired sauna! Super close to Bergen city
                    center and nice and quiet.
                  </p>
                </div>

                {/* Testimonial 4 - New */}
                <div className="bg-[#e6e0d2] p-8 rounded-lg shadow-sm border border-[#d4cfc1] min-w-[350px] backdrop-blur-sm">
                  <div className="text-6xl text-[#57401d] mb-4">"</div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#57401d] to-[#846537] flex items-center justify-center text-white font-bold text-lg">
                      EJ
                    </div>
                    <span
                      className="text-[#57401d] font-medium"
                      style={globalTextStyle}
                    >
                      Erik Johansen
                    </span>
                  </div>
                  <p
                    className="text-[#57401d] leading-relaxed"
                    style={globalTextStyle}
                  >
                    Fantastisk opplevelse! Den perfekte kombinasjonen av
                    tradisjonell badstue og moderne komfort. 🌟
                  </p>
                </div>

                {/* Testimonial 5 - New */}
                <div className="bg-[#e6e0d2] p-8 rounded-lg shadow-sm border border-[#d4cfc1] min-w-[350px] backdrop-blur-sm">
                  <div className="text-6xl text-[#57401d] mb-4">"</div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ebb82b] to-[#cb9950] flex items-center justify-center text-white font-bold text-lg">
                      MS
                    </div>
                    <span
                      className="text-[#57401d] font-medium"
                      style={globalTextStyle}
                    >
                      Maria Svensson
                    </span>
                  </div>
                  <p
                    className="text-[#57401d] leading-relaxed"
                    style={globalTextStyle}
                  >
                    Perfekt for avslapning etter en lang dag. Varm, koselig og
                    med den beste utsikten! 🏔️
                  </p>
                </div>

                {/* Duplicate first 2 for seamless loop */}
                <div className="bg-[#e6e0d2] p-8 rounded-lg shadow-sm border border-[#d4cfc1] min-w-[350px] backdrop-blur-sm">
                  <div className="text-6xl text-[#57401d] mb-4">"</div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ebb82b] to-[#cb9950] flex items-center justify-center text-white font-bold text-lg">
                      GH
                    </div>
                    <span
                      className="text-[#57401d] font-medium"
                      style={globalTextStyle}
                    >
                      Gitte Helen Arborg
                    </span>
                  </div>
                  <p
                    className="text-[#57401d] leading-relaxed"
                    style={globalTextStyle}
                  >
                    Anbefales på det sterkeste! Enkel ankomst, ren og fin badstu
                    med god temperatur 😊
                  </p>
                </div>

                <div className="bg-[#e6e0d2] p-8 rounded-lg shadow-sm border border-[#d4cfc1] min-w-[350px] backdrop-blur-sm">
                  <div className="text-6xl text-[#57401d] mb-4">"</div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#57401d] to-[#846537] flex items-center justify-center text-white font-bold text-lg">
                      GA
                    </div>
                    <span
                      className="text-[#57401d] font-medium"
                      style={globalTextStyle}
                    >
                      Gitte Helen Arborg
                    </span>
                  </div>
                  <p
                    className="text-[#57401d] leading-relaxed"
                    style={globalTextStyle}
                  >
                    Sykt varm og god badstue, kommer definitivt tilbake!🔥😍
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button
              className="border-2 border-[#57401d] text-[#57401d] px-8 py-4 rounded-lg text-lg font-medium hover:bg-[#57401d] hover:text-white transition-all duration-300 cursor-pointer transform hover:scale-105 hover:shadow-lg"
              style={globalTextStyle}
            >
              Explore more
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#131007] text-white py-6 sm:py-8 md:py-12 px-3 sm:px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-6 sm:mb-8 md:mb-16 space-y-4 sm:space-y-6 lg:space-y-0">
            {/* Left Side - Logo */}
            <div className="flex items-center gap-2 sm:gap-3 md:gap-4 justify-center lg:justify-start">
              <img
                src="/img/logo-vestfjord.png"
                alt="Vestfjord Sauna Logo"
                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12"
              />
              <span
                className="text-lg sm:text-xl md:text-2xl font-bold"
                style={globalTextStyle}
              >
                Vestfjord Sauna
              </span>
            </div>

            {/* Right Side - Locations responsive grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex gap-3 sm:gap-4 md:gap-8 justify-center lg:justify-end">
              <a
                href="#"
                className="text-white hover:text-[#ebb82b] transition-colors text-center lg:text-left text-sm sm:text-base"
                style={globalTextStyle}
              >
                Kjøkkelvik
              </a>
              <a
                href="#"
                className="text-white hover:text-[#ebb82b] transition-colors text-center lg:text-left text-sm sm:text-base"
                style={globalTextStyle}
              >
                Grimen
              </a>
              <a
                href="#"
                className="text-white hover:text-[#ebb82b] transition-colors text-center lg:text-left text-sm sm:text-base"
                style={globalTextStyle}
              >
                Østerøy
              </a>
              <a
                href="#"
                className="text-white hover:text-[#ebb82b] transition-colors text-center lg:text-left text-sm sm:text-base"
                style={globalTextStyle}
              >
                Husnes
              </a>
            </div>
          </div>

          {/* Bottom Row - Enhanced mobile stacking */}
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end space-y-4 sm:space-y-6 lg:space-y-0">
            {/* Left - Credits */}
            <div className="space-y-1 text-xs sm:text-sm text-gray-400 text-center lg:text-left order-3 lg:order-1">
              <p style={globalTextStyle}>Designed by - Maryniuk Design</p>
              <p style={globalTextStyle}>Developed by - ByBreyholtz</p>
            </div>

            {/* Center - Hours and Copyright */}
            <div className="text-xs sm:text-sm text-center order-1 lg:order-2">
              <p className="text-[#ebb82b] mb-1" style={globalTextStyle}>
                Åpningstid: kl. 06:00-23:00
              </p>
              <p className="text-gray-400" style={globalTextStyle}>
                ©2022 - 2025 Vestfjord Sauna
              </p>
            </div>

            {/* Right - Social Media and Org Number */}
            <div className="text-xs sm:text-sm text-center lg:text-right space-y-2 order-2 lg:order-3">
              <div className="flex gap-3 sm:gap-4 justify-center lg:justify-end">
                <a
                  href="#"
                  className="flex items-center gap-1 text-white hover:text-[#ebb82b] transition-colors"
                  style={globalTextStyle}
                >
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919-.058 1.265-.069 1.645-.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-4.358-.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.059 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <span className="hidden sm:inline" style={globalTextStyle}>
                    Instagram
                  </span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-1 text-white hover:text-[#ebb82b] transition-colors"
                  style={globalTextStyle}
                >
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <span className="hidden sm:inline" style={globalTextStyle}>
                    Facebook
                  </span>
                </a>
              </div>
              <p className="text-gray-400" style={globalTextStyle}>
                Org nr: 935097231
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
