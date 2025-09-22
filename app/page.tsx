import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Leaf, Users, BarChart3 } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-secondary py-16 md:py-24">
        <div className="container grid gap-8 md:grid-cols-2 md:gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Powering ESG Awareness Through Insightful Content
            </h1>
            <p className="text-lg md:text-xl text-gray-600">
              Explore our comprehensive resources on Environmental, Social, and Governance topics to enhance your
              understanding of sustainable practices.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/blogs">Explore Blogs</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/courses">Browse Courses</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-64 md:h-full">
            <Image
              src="/esg1.png?height=400&width=600"
              alt="ESG Sustainability"
              fill
              className="object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">About ReportGreen</h2>
            <p className="text-lg text-gray-600">
              ReportGreen is dedicated to making ESG (Environmental, Social, and Governance) concepts accessible to
              everyone. Our platform provides educational resources, insightful blogs, and practical tools to help
              individuals and organizations navigate the complex world of sustainability reporting and practices.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white border-2 border-primary/10 hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Leaf className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Environmental</h3>
                <p className="text-gray-600">
                  Explore topics related to climate change, resource conservation, pollution prevention, and
                  biodiversity protection.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white border-2 border-primary/10 hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Social</h3>
                <p className="text-gray-600">
                  Learn about human rights, labor standards, community relations, employee engagement, and diversity &
                  inclusion.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white border-2 border-primary/10 hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Governance</h3>
                <p className="text-gray-600">
                  Understand corporate governance, ethics, compliance, transparency, and risk management practices.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-primary">100+</p>
              <p className="text-gray-600">Blog Articles</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary">20+</p>
              <p className="text-gray-600">Courses</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary">5K+</p>
              <p className="text-gray-600">Monthly Readers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary">3</p>
              <p className="text-gray-600">ESG Categories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Highlights */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Latest Blog Posts</h2>
            <Button asChild variant="ghost">
              <Link href="/blogs" className="flex items-center gap-2">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Sample blog posts - these would be fetched from the database in a real implementation */}
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden">
                <div className="relative h-48">
                  <Image
                    src={`/esg2.png?height=200&width=400&text=Blog+${i}`}
                    alt={`Blog post ${i}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="mb-2">
                    <span className="inline-block px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full">
                      {i === 1 ? "Environmental" : i === 2 ? "Social" : "Governance"}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Sample Blog Post Title {i}</h3>
                  <p className="text-gray-600 mb-4">
                    This is a brief excerpt from the blog post that gives readers an idea of what the article is
                    about...
                  </p>
                  <Link
                    href={`/blogs/${i}`}
                    className="text-primary font-medium flex items-center gap-1 hover:underline"
                  >
                    Read More <ArrowRight className="h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Course Highlights */}
      <section className="py-16 bg-secondary">
        <div className="container">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Featured Courses</h2>
            <Button asChild variant="ghost">
              <Link href="/courses" className="flex items-center gap-2">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Sample courses - these would be fetched from the database in a real implementation */}
            {[1, 2].map((i) => (
              <Card key={i} className="overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="relative h-48 md:h-auto md:w-1/3">
                    <Image
                      src={`/esg4.png?height=200&width=200&text=Course+${i}`}
                      alt={`Course ${i}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="p-6 md:w-2/3">
                    <div className="mb-2">
                      <span className="inline-block px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full">
                        {i === 1 ? "Environmental" : "Governance"}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">ESG Course Title {i}</h3>
                    <p className="text-gray-600 mb-4">
                      Learn the fundamentals of ESG reporting and implementation with this comprehensive course...
                    </p>
                    <Link
                      href={`/courses/${i}`}
                      className="text-primary font-medium flex items-center gap-1 hover:underline"
                    >
                      Start Learning <ArrowRight className="h-4 w-4" />
                    </Link>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your ESG Journey?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join our community of sustainability enthusiasts and professionals to enhance your knowledge and make a
            positive impact.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100">
              <Link href="/blogs">Explore Content</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-black hover:bg-white/10">
              <Link href="/auth/signin">Sign Up Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
