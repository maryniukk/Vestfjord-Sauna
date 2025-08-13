"use client";

import { Instagram, Facebook, X } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const router = useRouter();

  const scrollToSection = (sectionId: string) => {
    setIsSidebarOpen(false);
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 500); // Increased delay to match new transition duration
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[9999] px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-6 backdrop-blur-md bg-black/30 border-b border-white/10">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="text-white text-sm sm:text-base md:text-lg font-medium hover:text-[#ebb82b] transition-all duration-300 drop-shadow-sm min-w-[60px] text-left hover:scale-105"
          >
            Menu
          </button>

          <div
            className="flex items-center cursor-pointer"
            onClick={scrollToTop}
          >
            <img
              src="/img/logo-vestfjord.png"
              alt="Vestfjord Sauna Logo"
              className="w-8 h-8 sm:w-7 sm:h-7 md:w-9 md:h-9 lg:w-8 lg:h-8 xl:w-10 xl:h-10 drop-shadow-sm transition-transform duration-300"
            />
            <span className="text-white text-sm sm:text-base md:text-lg font-normal drop-shadow-sm ml-4 sm:ml-3 md:ml-2">
              Vestfjord Sauna
            </span>
          </div>

          <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-4 min-w-[60px] justify-end">
            <Instagram className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white hover:text-[#ebb82b] transition-all duration-300 cursor-pointer drop-shadow-sm hover:scale-110" />
            <Facebook className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white hover:text-[#ebb82b] transition-all duration-300 cursor-pointer drop-shadow-sm hover:scale-110" />
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[99999] transition-all duration-500 ease-out ${
          isSidebarOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {/* Overlay with smoother transition */}
        <div
          className={`absolute inset-0 bg-black transition-all duration-500 ease-out ${
            isSidebarOpen ? "opacity-40 backdrop-blur-sm" : "opacity-0"
          }`}
          onClick={() => setIsSidebarOpen(false)}
        />

        <div
          className={`absolute left-0 top-0 h-full w-64 xs:w-72 sm:w-80 bg-[#efebe0] shadow-2xl transform transition-all duration-500 ease-out ${
            isSidebarOpen
              ? "translate-x-0 scale-100"
              : "-translate-x-full scale-95"
          }`}
        >
          <div className="flex flex-col h-full">
            <div className="flex justify-end p-3 sm:p-4 md:p-6">
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="text-[#57401d] hover:text-[#ebb82b] transition-all duration-300 p-2 rounded-full hover:bg-[#57401d]/10 hover:scale-110"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            <div className="flex flex-col items-center px-4 pt-1 pb-4">
              <img
                src="/img/logo-vestfjord-dark.png"
                alt="Vestfjord Sauna Logo"
                onClick={() => {
                  setIsSidebarOpen(false);
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }, 500);
                }}
                className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 mb-3 transition-transform duration-300 hover:scale-105 cursor-pointer"
              />
            </div>

            <nav className="flex-1 px-4">
              <ul className="flex flex-col gap-3">
                <li>
                  <button
                    onClick={() => {
                      setIsSidebarOpen(false);
                      setTimeout(() => {
                        window.location.href = "/about-us";
                      }, 500);
                    }}
                    className="text-[#57401d] text-base sm:text-lg md:text-xl font-bold hover:text-[#ebb82b] transition-all duration-300 text-left w-full py-2 px-3 rounded-lg hover:bg-[#ebb82b]/10 hover:translate-x-2 hover:scale-105"
                  >
                    About us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("booking")}
                    className="text-[#ebb82b] text-base sm:text-lg md:text-xl font-bold hover:text-[#cb9950] transition-all duration-300 text-left w-full py-2 px-3 rounded-lg hover:bg-[#ebb82b]/10 hover:translate-x-2 hover:scale-105"
                  >
                    How to book?
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("husnes-sauna")}
                    className="text-[#57401d] text-base sm:text-lg md:text-xl font-bold hover:text-[#ebb82b] transition-all duration-300 text-left w-full py-2 px-3 rounded-lg hover:bg-[#ebb82b]/10 hover:translate-x-2 hover:scale-105"
                  >
                    Saunas +
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("faq")}
                    className="text-[#57401d] text-base sm:text-lg md:text-xl font-bold hover:text-[#ebb82b] transition-all duration-300 text-left w-full py-2 px-3 rounded-lg hover:bg-[#ebb82b]/10 hover:translate-x-2 hover:scale-105"
                  >
                    FAQ
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("membership")}
                    className="text-[#57401d] text-base sm:text-lg md:text-xl font-bold hover:text-[#ebb82b] transition-all duration-300 text-left w-full py-2 px-3 rounded-lg hover:bg-[#ebb82b]/10 hover:translate-x-2 hover:scale-105"
                  >
                    Bli medlem
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("reviews")}
                    className="text-[#57401d] text-base sm:text-lg md:text-xl font-bold hover:text-[#ebb82b] transition-all duration-300 text-left w-full py-2 px-3 rounded-lg hover:bg-[#ebb82b]/10 hover:translate-x-2 hover:scale-105"
                  >
                    Reviews
                  </button>
                </li>
              </ul>
            </nav>

            <div className="px-4 pb-4">
              <div className="text-center mb-4">
                <div className="text-[#57401d] text-sm sm:text-base md:text-lg font-bold mb-1">
                  Åpningstid: kl.
                </div>
                <div className="text-[#57401d] text-sm sm:text-base md:text-lg font-bold">
                  06:00-23:00
                </div>
              </div>

              <button
                onClick={() => {
                  setIsSidebarOpen(false);
                  setTimeout(() => {
                    router.push("/booking");
                  }, 500);
                }}
                className="w-full bg-[#ebb82b] hover:bg-[#cb9950] text-[#57401d] py-2.5 sm:py-3 md:py-4 px-3 sm:px-4 md:px-6 rounded-lg text-sm sm:text-base md:text-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg transform cursor-pointer"
              >
                Reserver badstue
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
