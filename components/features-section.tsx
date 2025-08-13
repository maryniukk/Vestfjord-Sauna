import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, Shield, BarChart3, Users } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Process data and execute workflows at unprecedented speeds with our optimized infrastructure.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption and compliance standards keep your sensitive data protected 24/7.",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Gain deep insights with real-time reporting and customizable dashboards that drive decisions.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Seamlessly work together with built-in communication tools and shared workspaces.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#131007] mb-4">Powerful Features for Modern Teams</h2>
          <p className="text-lg text-[#57401d] max-w-2xl mx-auto">
            Everything you need to streamline operations and accelerate growth, all in one comprehensive platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-[#fff8e4] hover:border-[#ebb82b] transition-colors group">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-[#ebb82b] rounded-full flex items-center justify-center mb-4 group-hover:bg-[#cb9950] transition-colors">
                  <feature.icon className="h-8 w-8 text-[#131007]" />
                </div>
                <CardTitle className="text-[#131007]">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#57401d] text-center">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
