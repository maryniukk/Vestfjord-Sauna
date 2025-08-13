import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc.",
    content:
      "StreamLine transformed our operations completely. We've seen a 40% increase in productivity since implementation.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Operations Director, GrowthCorp",
    content:
      "The automation features saved us countless hours. Our team can now focus on strategic initiatives instead of manual tasks.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Founder, InnovateLab",
    content:
      "Outstanding platform with exceptional support. The analytics dashboard gives us insights we never had before.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-[#fff8e4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#131007] mb-4">Trusted by Industry Leaders</h2>
          <p className="text-lg text-[#57401d] max-w-2xl mx-auto">
            See what our customers are saying about their experience with StreamLine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white border-[#ebb82b] shadow-lg">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-[#ebb82b] fill-current" />
                  ))}
                </div>
                <p className="text-[#57401d] mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-[#131007]">{testimonial.name}</p>
                  <p className="text-sm text-[#57401d]">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
