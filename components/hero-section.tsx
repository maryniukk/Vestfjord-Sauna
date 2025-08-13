import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#131007] mb-6">
            Streamline Your Business
            <span className="block text-[#ebb82b]">Operations Today</span>
          </h1>
          <p className="text-xl text-[#57401d] mb-8 max-w-3xl mx-auto leading-relaxed">
            Transform your workflow with our powerful SaaS platform. Automate tasks, boost productivity, and scale your
            business with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-[#ebb82b] hover:bg-[#cb9950] text-[#131007] font-semibold px-8 py-3">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-[#57401d] text-[#57401d] hover:bg-[#57401d] hover:text-[#fff8e4] px-8 py-3 bg-transparent"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#ebb82b] rounded-full opacity-10 blur-3xl"></div>
      </div>
    </section>
  )
}
