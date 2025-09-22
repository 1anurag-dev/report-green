import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, BarChart3, LineChart } from "lucide-react"

export default function ServicesPage() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Our Services</h1>
        <p className="text-lg text-gray-600">Coming Soon: Tools & Consulting for ESG Reporting</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <Card className="bg-white border-2 border-primary/10 hover:border-primary/30 transition-colors">
          <CardContent className="p-8">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <LineChart className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4">ESG Reporting Tools</h3>
            <p className="text-gray-600 mb-6">
              Our upcoming suite of ESG reporting tools will help organizations track, measure, and report on their
              environmental, social, and governance performance with ease and accuracy.
            </p>
            <div className="flex items-center text-sm text-primary">
              <Clock className="h-4 w-4 mr-2" />
              <span>Coming Q3 2023</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-primary/10 hover:border-primary/30 transition-colors">
          <CardContent className="p-8">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <BarChart3 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4">ESG Consulting Services</h3>
            <p className="text-gray-600 mb-6">
              Our team of ESG experts will provide personalized consulting services to help organizations develop and
              implement effective ESG strategies tailored to their specific needs and goals.
            </p>
            <div className="flex items-center text-sm text-primary">
              <Clock className="h-4 w-4 mr-2" />
              <span>Coming Q4 2023</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-secondary rounded-lg p-8 text-center max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Stay Updated</h2>
        <p className="text-gray-600 mb-6">
          Sign up to receive updates about our upcoming services and be the first to know when they launch.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <Button>Subscribe</Button>
        </div>
      </div>
    </div>
  )
}
