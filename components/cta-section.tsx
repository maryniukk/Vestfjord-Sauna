import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CtaSection() {
  return (
    <section className="py-20 bg-[#131007] text-[#fff8e4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
        <p className="text-xl mb-8 opacity-90">
          Join thousands of companies already using StreamLine to streamline their operations and accelerate growth.
          Start your free trial today.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-[#ebb82b] hover:bg-[#cb9950] text-[#131007] font-semibold px-8 py-3">
            Start Free Trial
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-[#fff8e4] text-[#fff8e4] hover:bg-[#fff8e4] hover:text-[#131007] px-8 py-3 bg-transparent"
          >
            Schedule Demo
          </Button>
        </div>
        <p className="text-sm opacity-75 mt-4">No credit card required • 14-day free trial • Cancel anytime</p>
      </div>
    </section>
  )
}
