"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AboutUsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#efebe0] via-[#f5f1e8] to-[#faf7f2]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-[9999] px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-6 backdrop-blur-md bg-black/30 border-b border-white/10">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="text-white text-sm sm:text-base md:text-lg font-medium hover:text-[#ebb82b] transition-all duration-300 drop-shadow-sm min-w-[60px] text-left hover:scale-105"
          >
            Menu
          </button>

          <div
            className="flex items-center space-x-3 sm:space-x-2 cursor-pointer"
            onClick={() => (window.location.href = "/")}
          >
            <img
              src="/img/logo-vestfjord.png"
              alt="Vestfjord Sauna Logo"
              className="w-8 h-8 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-8 lg:h-8 xl:w-10 xl:h-10 drop-shadow-sm transition-transform duration-300"
            />
            <span className="text-white text-sm sm:text-base md:text-lg font-normal drop-shadow-sm">
              Vestfjord Sauna
            </span>
          </div>

          <div className="min-w-[60px]"></div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen pt-48 pb-24 px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <img
            src="/img/about-us.jpeg"
            alt="Vestfjord Sauna Background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-6xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
            About Vestfjord Sauna
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-white/90 mb-8 max-w-4xl mx-auto drop-shadow-xl">
            Where tradition meets wellness in the heart of Norway's majestic
            fjords
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <h2 className="text-4xl md:text-5xl font-bold text-[#57401d] mb-6 relative">
                  Our Story
                  <div className="absolute -bottom-2 left-0 w-20 h-1 bg-[#ebb82b] rounded-full"></div>
                </h2>
              </div>
              <div className="space-y-6 text-lg text-[#57401d] leading-relaxed">
                <p>
                  Nestled in the heart of Vestfjord, our sauna tradition began
                  with a simple vision: to bring authentic Nordic wellness
                  experiences to the modern world. Founded by local enthusiasts
                  who grew up with the healing power of traditional saunas,
                  we've created spaces where tradition meets contemporary
                  comfort.
                </p>
                <p>
                  Our journey started with a single sauna in Husnes and has
                  grown to include multiple locations across the fjord, each
                  carefully designed to honor the natural beauty and cultural
                  heritage of our region.
                </p>
                <p>
                  Today, we continue to preserve the ancient art of sauna
                  bathing while making it accessible to everyone who seeks the
                  restorative power of heat, steam, and community.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="w-full max-w-[640px] h-48 sm:h-64 md:h-80 lg:h-[512px] mx-auto rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="/img/husnes-3.jpg"
                  alt="Husnes Sauna Interior"
                  className="w-full h-full object-cover object-bottom sm:object-center md:object-center lg:object-center"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#ebb82b]/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-4 bg-white/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-[#57401d] mb-8 relative inline-block">
              Our Mission
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-[#ebb82b] rounded-full"></div>
            </h2>
            <p className="text-xl md:text-2xl text-[#57401d] max-w-4xl mx-auto leading-relaxed">
              To preserve and share the authentic Nordic sauna experience,
              creating spaces where people can reconnect with nature, tradition,
              and themselves.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group text-center p-8 bg-white/80 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#ebb82b] to-[#cb9950] rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">🔥</span>
              </div>
              <h3 className="text-2xl font-bold text-[#57401d] mb-4">
                Authentic Experience
              </h3>
              <p className="text-[#57401d] text-lg leading-relaxed">
                Traditional sauna methods passed down through generations,
                carefully preserved and enhanced for modern wellness seekers.
              </p>
            </div>

            <div className="group text-center p-8 bg-white/80 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#ebb82b] to-[#cb9950] rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">🌿</span>
              </div>
              <h3 className="text-2xl font-bold text-[#57401d] mb-4">
                Natural Wellness
              </h3>
              <p className="text-[#57401d] text-lg leading-relaxed">
                Harnessing the healing power of heat, natural materials, and the
                therapeutic benefits of traditional Nordic wellness practices.
              </p>
            </div>

            <div className="group text-center p-8 bg-white/80 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#ebb82b] to-[#cb9950] rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="text-2xl font-bold text-[#57401d] mb-4">
                Community
              </h3>
              <p className="text-[#57401d] text-lg leading-relaxed">
                Building meaningful connections through shared wellness
                experiences, creating a supportive community around authentic
                sauna culture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-[#57401d] text-center mb-20 relative">
            Our Values
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-[#ebb82b] rounded-full"></div>
          </h2>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="group flex items-start space-x-6 p-6 bg-white/60 rounded-2xl hover:bg-white/80 transition-all duration-300 hover:shadow-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-[#ebb82b] to-[#cb9950] rounded-full flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-xl text-white font-bold">T</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#57401d] mb-3">
                    Tradition
                  </h3>
                  <p className="text-[#57401d] text-lg leading-relaxed">
                    We honor centuries-old sauna practices while thoughtfully
                    adapting them for modern needs, preserving the essence of
                    Nordic wellness culture.
                  </p>
                </div>
              </div>

              <div className="group flex items-start space-x-6 p-6 bg-white/60 rounded-2xl hover:bg-white/80 transition-all duration-300 hover:shadow-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-[#ebb82b] to-[#cb9950] rounded-full flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-xl text-white font-bold">S</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#57401d] mb-3">
                    Sustainability
                  </h3>
                  <p className="text-[#57401d] text-lg leading-relaxed">
                    Our saunas are built with eco-friendly materials and
                    energy-efficient practices, ensuring minimal environmental
                    impact while maximizing wellness benefits.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="group flex items-start space-x-6 p-6 bg-white/60 rounded-2xl hover:bg-white/80 transition-all duration-300 hover:shadow-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-[#ebb82b] to-[#cb9950] rounded-full flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-xl text-white font-bold">Q</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#57401d] mb-3">
                    Quality
                  </h3>
                  <p className="text-[#57401d] text-lg leading-relaxed">
                    Every detail is crafted with care, from construction
                    materials to customer service, ensuring an exceptional
                    experience that exceeds expectations.
                  </p>
                </div>
              </div>

              <div className="group flex items-start space-x-6 p-6 bg-white/60 rounded-2xl hover:bg-white/80 transition-all duration-300 hover:shadow-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-[#ebb82b] to-[#cb9950] rounded-full flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-xl text-white font-bold">A</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#57401d] mb-3">
                    Accessibility
                  </h3>
                  <p className="text-[#57401d] text-lg leading-relaxed">
                    Making authentic sauna experiences available to everyone in
                    our community, regardless of background or experience level.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-4 bg-white/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-[#57401d] text-center mb-20 relative">
            Meet Our Team
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-[#ebb82b] rounded-full"></div>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="group text-center p-8 bg-white/80 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-[#ebb82b] to-[#cb9950] rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                <span className="text-5xl">👨‍💼</span>
              </div>
              <h3 className="text-2xl font-bold text-[#57401d] mb-2">
                Erik Hansen
              </h3>
              <p className="text-[#ebb82b] font-semibold mb-4">Founder & CEO</p>
              <p className="text-[#57401d] text-lg leading-relaxed mb-4">
                A native of Vestfjord, Erik grew up with sauna culture in his
                blood. His vision to bring authentic Nordic wellness to the
                modern world drives everything we do.
              </p>
              <div className="flex justify-center space-x-3">
                <span className="px-3 py-1 bg-[#ebb82b]/20 rounded-full text-sm text-[#57401d]">
                  Visionary
                </span>
                <span className="px-3 py-1 bg-[#ebb82b]/20 rounded-full text-sm text-[#57401d]">
                  Leader
                </span>
              </div>
            </div>

            {/* Team Member 2 */}
            <div className="group text-center p-8 bg-white/80 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-[#ebb82b] to-[#cb9950] rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                <span className="text-5xl">👩‍🔬</span>
              </div>
              <h3 className="text-2xl font-bold text-[#57401d] mb-2">
                Dr. Sofia Berg
              </h3>
              <p className="text-[#ebb82b] font-semibold mb-4">
                Wellness Director
              </p>
              <p className="text-[#57401d] text-lg leading-relaxed mb-4">
                With a PhD in Traditional Medicine, Sofia ensures our sauna
                experiences are not only authentic but also scientifically
                proven to enhance health and wellness.
              </p>
              <div className="flex justify-center space-x-3">
                <span className="px-3 py-1 bg-[#ebb82b]/20 rounded-full text-sm text-[#57401d]">
                  Expert
                </span>
                <span className="px-3 py-1 bg-[#ebb82b]/20 rounded-full text-sm text-[#57401d]">
                  Innovator
                </span>
              </div>
            </div>

            {/* Team Member 3 */}
            <div className="group text-center p-8 bg-white/80 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-[#ebb82b] to-[#cb9950] rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                <span className="text-5xl">👨‍🏗️</span>
              </div>
              <h3 className="text-2xl font-bold text-[#57401d] mb-2">
                Magnus Olsen
              </h3>
              <p className="text-[#ebb82b] font-semibold mb-4">
                Head of Operations
              </p>
              <p className="text-[#57401d] text-lg leading-relaxed mb-4">
                A master craftsman with 20+ years of experience, Magnus oversees
                the construction and maintenance of all our saunas, ensuring
                they meet the highest standards.
              </p>
              <div className="flex justify-center space-x-3">
                <span className="px-3 py-1 bg-[#ebb82b]/20 rounded-full text-sm text-[#57401d]">
                  Craftsman
                </span>
                <span className="px-3 py-1 bg-[#ebb82b]/20 rounded-full text-sm text-[#57401d]">
                  Perfectionist
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-4 bg-gradient-to-r from-[#ebb82b]/20 to-[#cb9950]/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-[#57401d]">
                5
              </div>
              <div className="text-[#57401d] font-medium">Sauna Locations</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-[#57401d]">
                10K+
              </div>
              <div className="text-[#57401d] font-medium">Happy Guests</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-[#57401d]">
                24/7
              </div>
              <div className="text-[#57401d] font-medium">Online Booking</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-[#57401d]">
                100%
              </div>
              <div className="text-[#57401d] font-medium">Authentic</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="bg-gradient-to-br from-[#efebe0] to-[#f5f1e8] rounded-3xl p-12 shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-[#57401d] mb-6">
              Experience Our Tradition
            </h2>
            <p className="text-xl md:text-2xl text-[#57401d] mb-10 max-w-3xl mx-auto leading-relaxed">
              Book your sauna session today and discover the authentic Nordic
              wellness experience that has been cherished for generations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-[#ebb82b] hover:bg-[#cb9950] text-[#57401d] px-10 py-5 rounded-xl text-xl font-bold transition-all duration-300 cursor-pointer transform hover:scale-105 hover:shadow-2xl shadow-lg">
                Book Your Session
              </button>
              <button className="border-2 border-[#57401d] text-[#57401d] hover:bg-[#57401d] hover:text-white px-10 py-5 rounded-xl text-xl font-bold transition-all duration-300 cursor-pointer transform hover:scale-105">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sidebar */}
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
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="flex flex-col items-center px-4 pt-1 pb-4">
              <img
                src="/img/logo-vestfjord-dark.png"
                alt="Vestfjord Sauna Logo"
                onClick={() => {
                  setIsSidebarOpen(false);
                  setTimeout(() => {
                    window.location.href = "/";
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
                        window.location.href = "/";
                      }, 500);
                    }}
                    className="text-[#57401d] text-base sm:text-lg md:text-xl font-bold hover:text-[#ebb82b] transition-all duration-300 text-left w-full py-2 px-3 rounded-lg hover:bg-[#ebb82b]/10 hover:translate-x-2 hover:scale-105"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setIsSidebarOpen(false);
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }, 500);
                    }}
                    className="text-[#ebb82b] text-base sm:text-lg md:text-xl font-bold hover:text-[#cb9950] transition-all duration-300 text-left w-full py-2 px-3 rounded-lg hover:bg-[#ebb82b]/10 hover:translate-x-2 hover:scale-105"
                  >
                    About us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setIsSidebarOpen(false);
                      setTimeout(() => {
                        window.location.href = "/how-to-book";
                      }, 500);
                    }}
                    className="text-[#57401d] text-base sm:text-lg md:text-xl font-bold hover:text-[#ebb82b] transition-all duration-300 text-left w-full py-2 px-3 rounded-lg hover:bg-[#ebb82b]/10 hover:translate-x-2 hover:scale-105"
                  >
                    How to book?
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setIsSidebarOpen(false);
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }, 500);
                    }}
                    className="text-[#57401d] text-base sm:text-lg md:text-xl font-bold hover:text-[#ebb82b] transition-all duration-300 text-left w-full py-2 px-3 rounded-lg hover:bg-[#ebb82b]/10 hover:translate-x-2 hover:scale-105"
                  >
                    Saunas +
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setIsSidebarOpen(false);
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }, 500);
                    }}
                    className="text-[#57401d] text-base sm:text-lg md:text-xl font-bold hover:text-[#ebb82b] transition-all duration-300 text-left w-full py-2 px-3 rounded-lg hover:bg-[#ebb82b]/10 hover:translate-x-2 hover:scale-105"
                  >
                    FAQ
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setIsSidebarOpen(false);
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }, 500);
                    }}
                    className="text-[#57401d] text-base sm:text-lg md:text-xl font-bold hover:text-[#ebb82b] transition-all duration-300 text-left w-full py-2 px-3 rounded-lg hover:bg-[#ebb82b]/10 hover:translate-x-2 hover:scale-105"
                  >
                    Bli medlem
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setIsSidebarOpen(false);
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }, 500);
                    }}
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
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-[#ebb82b]/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
