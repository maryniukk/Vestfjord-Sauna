import { Header } from "@/components/header";
import { Bookmark, Waves, Check } from "lucide-react";

export default function HowToBookPage() {
  return (
    <div className="min-h-screen bg-[#efebe0]">
      <Header />

      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-[#57401d] text-4xl md:text-5xl font-bold mb-8">
            The sauna experience, simplified
          </h1>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {/* Step 1 */}
          <div className="bg-white rounded-lg p-8 relative">
            <div className="absolute -top-4 left-6 w-8 h-8 bg-[#57401d] text-white rounded-full flex items-center justify-center text-sm font-medium">
              1
            </div>
            <div className="flex justify-center mb-6 mt-4">
              <Bookmark
                className="w-12 h-12 text-[#57401d]"
                strokeWidth={1.5}
              />
            </div>
            <h3 className="text-[#57401d] text-xl font-medium mb-4 text-center">
              Book a session
            </h3>
            <div className="text-[#867864] text-center space-y-1">
              <p>Choose your sauna and time.</p>
              <p>Go solo or share — your call.</p>
              <p>All sessions are drop-in.</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-lg p-8 relative">
            <div className="absolute -top-4 left-6 w-8 h-8 bg-[#57401d] text-white rounded-full flex items-center justify-center text-sm font-medium">
              2
            </div>
            <div className="flex justify-center mb-6 mt-4">
              <Waves className="w-12 h-12 text-[#57401d]" strokeWidth={1.5} />
            </div>
            <h3 className="text-[#57401d] text-xl font-medium mb-4 text-center">
              Pay online
            </h3>
            <div className="text-[#867864] text-center space-y-1">
              <p>Use Vipps or card.</p>
              <p>You'll get a confirmation and your entry</p>
              <p>code by email.</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-lg p-8 relative">
            <div className="absolute -top-4 left-6 w-8 h-8 bg-[#57401d] text-white rounded-full flex items-center justify-center text-sm font-medium">
              3
            </div>
            <div className="flex justify-center mb-6 mt-4">
              <Check className="w-12 h-12 text-[#57401d]" strokeWidth={1.5} />
            </div>
            <h3 className="text-[#57401d] text-xl font-medium mb-4 text-center">
              Enjoy the sauna
            </h3>
            <div className="text-[#867864] text-center space-y-1">
              <p>Choose your sauna and time</p>
              <p>Go solo or share — your call</p>
              <p>All sessions are drop-in</p>
            </div>
          </div>
        </div>

        <div className="text-center mb-24">
          <button className="bg-[#57401d] hover:bg-[#46321a] text-white px-12 py-4 rounded-lg text-lg font-medium transition-colors duration-200 cursor-pointer">
            Reserver badstue
          </button>
        </div>

        <div className="text-center mb-16">
          <h1 className="text-[#57401d] text-4xl md:text-5xl font-bold mb-8">
            The sauna experience, simplified
          </h1>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {/* Step 1 */}
          <div className="bg-white rounded-lg p-8 relative">
            <div className="absolute -top-4 left-6 w-8 h-8 bg-[#57401d] text-white rounded-full flex items-center justify-center text-sm font-medium">
              1
            </div>
            <div className="flex justify-center mb-6 mt-4">
              <Bookmark
                className="w-12 h-12 text-[#57401d]"
                strokeWidth={1.5}
              />
            </div>
            <h3 className="text-[#57401d] text-xl font-medium mb-4 text-center">
              Book a session
            </h3>
            <div className="text-[#867864] text-center space-y-1">
              <p>Choose your sauna and time.</p>
              <p>Go solo or share — your call.</p>
              <p>All sessions are drop-in.</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-lg p-8 relative">
            <div className="absolute -top-4 left-6 w-8 h-8 bg-[#57401d] text-white rounded-full flex items-center justify-center text-sm font-medium">
              2
            </div>
            <div className="flex justify-center mb-6 mt-4">
              <Waves className="w-12 h-12 text-[#57401d]" strokeWidth={1.5} />
            </div>
            <h3 className="text-[#57401d] text-xl font-medium mb-4 text-center">
              Pay online
            </h3>
            <div className="text-[#867864] text-center space-y-1">
              <p>Use Vipps or card.</p>
              <p>You'll get a confirmation and your entry</p>
              <p>code by email.</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-lg p-8 relative">
            <div className="absolute -top-4 left-6 w-8 h-8 bg-[#57401d] text-white rounded-full flex items-center justify-center text-sm font-medium">
              3
            </div>
            <div className="flex justify-center mb-6 mt-4">
              <Check className="w-12 h-12 text-[#57401d]" strokeWidth={1.5} />
            </div>
            <h3 className="text-[#57401d] text-xl font-medium mb-4 text-center">
              Enjoy the sauna
            </h3>
            <div className="text-[#867864] text-center space-y-1">
              <p>Choose your sauna and time</p>
              <p>Go solo or share — your call</p>
              <p>All sessions are drop-in</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button className="bg-[#57401d] hover:bg-[#46321a] text-white px-12 py-4 rounded-lg text-lg font-medium transition-colors duration-200 cursor-pointer">
            Reserver badstue
          </button>
        </div>
      </main>
    </div>
  );
}
