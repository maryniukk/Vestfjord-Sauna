"use client";

import { useState } from "react";

export default function BookingPage() {
  const [selectedLocation, setSelectedLocation] = useState("grimen");
  const [selectedPeople, setSelectedPeople] = useState(1);
  const [selectedDate, setSelectedDate] = useState("01.08");
  const [showCalendar, setShowCalendar] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const locations = [
    { id: "kjøkkelvik", name: "Kjøkkelvik" },
    { id: "grimen", name: "Grimen" },
    { id: "osterøy", name: "Osterøy" },
    { id: "husnes", name: "Husnes" },
  ];

  const peopleOptions = [1, 2, 3, 4, 5, "6+"];
  const dates = ["30.07", "31.07", "01.08", "02.08", "03.08"];

  const calculatePrice = () => {
    if (selectedPeople <= 2) {
      return 450;
    } else {
      return 450 + (selectedPeople - 2) * 50;
    }
  };

  // Calendar functions
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const formatDate = (date: Date) => {
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    return `${day}.${month}`;
  };

  const isDateAvailable = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date >= today;
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(formatDate(date));
    setShowCalendar(false);
  };

  const nextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    );
  };

  const prevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#efebe0] via-[#f5f1e8] to-[#faf7f2]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-[9999] px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-6 backdrop-blur-md bg-black/30 border-b border-white/10">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <button
            onClick={() => window.history.back()}
            className="text-white text-sm sm:text-base md:text-lg font-medium hover:text-[#ebb82b] transition-all duration-300 drop-shadow-sm min-w-[60px] text-left hover:scale-105"
          >
            ← Back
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

      {/* Main Content */}
      <div className="pt-32 pb-24 px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="max-w-2xl mx-auto">
          {/* Title Section */}
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#57401d] mb-3 leading-tight">
              Book din badstu
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-[#57401d]/70 max-w-xl mx-auto leading-relaxed">
              Velg tidspunkt, fyll inn info og betal med Vipps eller kort.
            </p>
          </div>

          {/* Location Selection */}
          <div className="mb-6 bg-white/40 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-md">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#57401d] mb-3 text-center">
              Velg lokasjon
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 sm:gap-2">
              {locations.map((location) => (
                <button
                  key={location.id}
                  onClick={() => setSelectedLocation(location.id)}
                  className={`py-3 sm:py-4 px-4 sm:px-6 rounded-lg font-medium text-sm sm:text-base transition-all duration-300 hover:scale-105 hover:shadow-md min-h-[44px] ${
                    selectedLocation === location.id
                      ? "bg-[#ebb82b] text-[#57401d] shadow-lg transform scale-105"
                      : "bg-white/80 text-[#57401d] hover:bg-white hover:shadow-md"
                  }`}
                >
                  {location.name}
                </button>
              ))}
            </div>
          </div>

          {/* People Selection */}
          <div className="mb-6 bg-white/40 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-md">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#57401d] mb-3 text-center">
              Velg antall personer
            </h2>
            <div className="grid grid-cols-3 gap-1 sm:gap-2 mb-3">
              {peopleOptions.map((people) => (
                <button
                  key={people}
                  onClick={() =>
                    setSelectedPeople(typeof people === "number" ? people : 6)
                  }
                  className={`py-3 sm:py-4 px-4 sm:px-6 rounded-lg font-medium text-sm sm:text-base transition-all duration-300 hover:scale-105 hover:shadow-md min-h-[44px] ${
                    selectedPeople === people
                      ? "bg-[#ebb82b] text-[#57401d] shadow-lg transform scale-105"
                      : "bg-white/80 text-[#57401d] hover:bg-white hover:shadow-md"
                  }`}
                >
                  {people}
                </button>
              ))}
            </div>
            <div className="text-center text-[#57401d]/80 bg-white/60 rounded-lg p-2 sm:p-3 backdrop-blur-sm">
              <p className="text-sm sm:text-base font-semibold mb-1">
                Valgt: {selectedPeople}{" "}
                {selectedPeople === 1 ? "person" : "personer"}
              </p>
              <p className="text-xs sm:text-sm">
                (450 kr for 1-2 personer • +50 kr per ekstra person)
              </p>
            </div>
          </div>

          {/* Date Selection */}
          <div className="mb-6 bg-white/40 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-md">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#57401d] mb-3 text-center">
              Velg dato
            </h2>
            <div className="grid grid-cols-3 gap-1 sm:gap-2">
              {dates.map((date) => (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`py-3 sm:py-4 px-4 sm:px-6 rounded-lg font-medium text-sm sm:text-base transition-all duration-300 hover:scale-105 hover:shadow-md min-h-[44px] ${
                    selectedDate === date
                      ? "bg-[#ebb82b] text-[#57401d] shadow-lg transform scale-105"
                      : "bg-white/80 text-[#57401d] hover:bg-white hover:shadow-md"
                  }`}
                >
                  {date}
                </button>
              ))}
              <button
                onClick={() => setShowCalendar(!showCalendar)}
                className={`py-3 sm:py-4 px-4 sm:px-6 rounded-lg font-medium text-sm sm:text-base transition-all duration-300 hover:scale-105 hover:shadow-md min-h-[44px] ${
                  showCalendar
                    ? "bg-[#ebb82b] text-[#57401d] shadow-lg"
                    : "bg-white/80 text-[#57401d] hover:bg-white hover:shadow-md"
                }`}
              >
                {showCalendar ? "Skjul kalender" : "Vis kalender"}
              </button>
            </div>
          </div>

          {/* Calendar Modal */}
          {showCalendar && (
            <div className="fixed inset-0 z-[99999] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full max-h-[90vh] overflow-y-auto">
                {/* Calendar Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                  <h3 className="text-lg font-bold text-[#57401d]">
                    Velg dato
                  </h3>
                  <button
                    onClick={() => setShowCalendar(false)}
                    className="text-gray-500 hover:text-[#ebb82b] transition-colors duration-300 p-2 rounded-full hover:bg-gray-100"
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
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                {/* Month Navigation */}
                <div className="flex items-center justify-between p-4">
                  <button
                    onClick={prevMonth}
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-300"
                  >
                    <svg
                      className="w-5 h-5 text-[#57401d]"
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
                  <h4 className="text-lg font-semibold text-[#57401d]">
                    {currentMonth.toLocaleDateString("no-NO", {
                      month: "long",
                      year: "numeric",
                    })}
                  </h4>
                  <button
                    onClick={nextMonth}
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-300"
                  >
                    <svg
                      className="w-5 h-5 text-[#57401d]"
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
                </div>

                {/* Calendar Grid */}
                <div className="p-4">
                  {/* Week days */}
                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {["Sø", "Ma", "Ti", "On", "To", "Fr", "Lø"].map((day) => (
                      <div
                        key={day}
                        className="text-center text-sm font-medium text-gray-500 py-2"
                      >
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Calendar days */}
                  <div className="grid grid-cols-7 gap-1">
                    {(() => {
                      const { daysInMonth, startingDayOfWeek } =
                        getDaysInMonth(currentMonth);
                      const days = [];

                      // Add empty cells for days before month starts
                      for (let i = 0; i < startingDayOfWeek; i++) {
                        days.push(
                          <div key={`empty-${i}`} className="h-10"></div>
                        );
                      }

                      // Add days of the month
                      for (let day = 1; day <= daysInMonth; day++) {
                        const date = new Date(
                          currentMonth.getFullYear(),
                          currentMonth.getMonth(),
                          day
                        );
                        const isAvailable = isDateAvailable(date);
                        const isSelected = formatDate(date) === selectedDate;

                        days.push(
                          <button
                            key={day}
                            onClick={() =>
                              isAvailable && handleDateSelect(date)
                            }
                            disabled={!isAvailable}
                            className={`h-10 rounded-lg text-sm font-medium transition-all duration-300 ${
                              isSelected
                                ? "bg-[#ebb82b] text-[#57401d] shadow-lg"
                                : isAvailable
                                ? "bg-white text-[#57401d] hover:bg-gray-50 border border-gray-200"
                                : "bg-gray-100 text-gray-400 cursor-not-allowed"
                            }`}
                          >
                            {day}
                          </button>
                        );
                      }

                      return days;
                    })()}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Total Price */}
          <div className="text-center mb-6 bg-gradient-to-r from-[#ebb82b]/20 to-[#cb9950]/20 rounded-xl p-4 sm:p-6 shadow-md">
            <p className="text-base sm:text-lg md:text-xl text-[#57401d]/80 mb-2">
              Totalpris:
            </p>
            <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#57401d] mb-2">
              {calculatePrice()} kr
            </p>
            <div className="w-16 h-1 bg-[#ebb82b] rounded-full mx-auto"></div>
          </div>

          {/* Payment Buttons */}
          <div className="space-y-3">
            <button className="w-full bg-gradient-to-r from-[#FF6B35] to-[#FF8A65] hover:from-[#E55A2B] hover:to-[#FF6B35] text-white py-3 sm:py-4 px-4 sm:px-6 rounded-lg text-lg sm:text-xl font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg transform shadow-md">
              Betal med Vipps
            </button>
            <button className="w-full bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:from-[#4F46E5] hover:to-[#6366F1] text-white py-3 sm:py-4 px-4 sm:px-6 rounded-lg text-lg sm:text-xl font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg transform shadow-md">
              Betal med Stripe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
