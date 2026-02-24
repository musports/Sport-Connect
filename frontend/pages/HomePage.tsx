import { Link } from "react-router-dom";
import { Users, Calendar, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function HomePage() {
  const features = [
    {
      icon: Users,
      title: "Find Expert Coaches",
      description: "Connect with certified coaches across various sports disciplines",
      link: "/coaches",
      linkText: "Browse Coaches",
    },
    {
      icon: Calendar,
      title: "Join Events",
      description: "Discover and participate in local sports events and competitions",
      link: "/events",
      linkText: "View Events",
    },
    {
      icon: ShoppingBag,
      title: "Buy & Sell Equipment",
      description: "Trade sports gear and equipment with other athletes",
      link: "/marketplace",
      linkText: "Visit Marketplace",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section - This is where your background image would go */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white">
        <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Connect. Train. Excel.
            </h1>
            <p className="text-lg md:text-xl mb-8 text-blue-100">
              Your all-in-one platform to find expert coaches, join exciting events, and trade equipment with fellow athletes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-blue-50">
                <Link to="/coaches">Find a Coach</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-black hover:bg-blue-100">
                <Link to="/events">Browse Events</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Whether you're starting your journey or looking to take your performance to the next level
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} className="transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="ghost" className="w-full justify-between">
                  <Link to={feature.link}>
                    {feature.linkText}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of athletes already using SportConnect to achieve their goals
          </p>
          <Button asChild size="lg">
            <Link to="/coaches">Get Started</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
