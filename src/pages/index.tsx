import { useState, useEffect } from "react";
import Link from "next/link";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Sparkles, 
  MessageCircle, 
  TrendingUp, 
  BookOpen, 
  Lightbulb,
  Heart,
  ArrowRight,
  Check
} from "lucide-react";

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const features = [
    {
      icon: Sparkles,
      title: "Welcome to Aura",
      description: "A quiet moment to set your intention and begin the journey of defining your future self.",
      gradient: "from-primary to-primary/80"
    },
    {
      icon: MessageCircle,
      title: "Mentor Chat",
      description: "The heart of the experience. Your future self offers guidance and asks challenging questions to help you integrate your daily lessons.",
      gradient: "from-accent to-accent/80"
    },
    {
      icon: TrendingUp,
      title: "Growth Roadmap",
      description: "A visual representation of your evolutionary path, showing the milestones you've achieved and the integrations still to come.",
      gradient: "from-tertiary to-tertiary/80"
    },
    {
      icon: BookOpen,
      title: "Daily Reflection",
      description: "A dedicated space to honor your micro-victories and capture moments of clarity before they fade.",
      gradient: "from-primary to-accent"
    },
    {
      icon: Lightbulb,
      title: "Wisdom Library",
      description: "Your sacred repository of shared insights, previous reflections, and the quiet echoes of clarity you've discovered along the way.",
      gradient: "from-accent to-tertiary"
    }
  ];

  const benefits = [
    "AI-powered guidance from your future self",
    "Track your personal evolution journey",
    "Capture and preserve moments of clarity",
    "Build lasting habits with daily reflections",
    "Curate your personal wisdom library"
  ];

  return (
    <>
      <SEO
        title="Aura - Personal Evolution Journey"
        description="An AI-powered personal development platform where you converse with your future, idealized self. A serene space for self-reflection and growth."
      />
      
      {/* Aura Glow - Background decorative */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="aura-glow aura-primary" style={{ top: "10%", left: "15%" }} />
        <div className="aura-glow aura-secondary" style={{ bottom: "20%", right: "10%" }} />
        <div className="aura-glow aura-tertiary" style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />
      </div>

      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
          <div className={`text-center space-y-12 max-w-4xl transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="inline-flex items-center justify-center w-28 h-28 rounded-full bg-gradient-to-br from-primary to-tertiary mb-8 ambient-shadow">
              <Sparkles className="w-14 h-14 text-background" />
            </div>
            
            <div className="space-y-6">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif text-primary leading-tight">
                Aura
              </h1>
              <p className="text-2xl md:text-3xl text-foreground/80 font-medium">
                Personal Evolution Journey
              </p>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                An AI-powered sanctuary where you converse with your future self, integrate daily lessons, and map your path to transformation
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Link href="/signup">
                <Button
                  size="lg"
                  className="gap-3 rounded-full px-12 py-8 text-lg bg-gradient-to-r from-primary to-primary-container hover:opacity-90 ambient-shadow"
                >
                  Begin Your Journey
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-3 rounded-full px-12 py-8 text-lg border-2 hover:bg-primary/5"
                >
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif text-primary">
                Five Pillars of Growth
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Each feature designed to support your journey of self-discovery and intentional evolution
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card 
                    key={index}
                    className={`border-none shadow-lg hover:shadow-xl transition-all duration-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <CardContent className="p-8 space-y-4">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} ambient-shadow`}>
                        <Icon className="w-8 h-8 text-background" />
                      </div>
                      <h3 className="text-2xl font-serif text-primary">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 px-4 bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif text-primary">
                Why Choose Aura
              </h2>
              <p className="text-xl text-muted-foreground">
                A sacred space designed for your transformation
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className={`flex items-start gap-4 p-6 rounded-2xl bg-background shadow-sm transition-all duration-500 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center">
                    <Check className="w-5 h-5 text-background" />
                  </div>
                  <p className="text-lg text-foreground/90">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-24 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary via-accent to-tertiary ambient-shadow mb-4">
              <Heart className="w-10 h-10 text-background" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-primary">
              Ready to Begin?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Take the first step toward the person you're becoming. Your future self is waiting.
            </p>
            <Link href="/signup">
              <Button
                size="lg"
                className="gap-3 rounded-full px-12 py-8 text-lg bg-gradient-to-r from-primary to-primary-container hover:opacity-90 ambient-shadow"
              >
                Start Your Journey
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 border-t border-border/50">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-tertiary flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-background" />
                  </div>
                  <span className="text-2xl font-serif text-primary">Aura</span>
                </div>
                <p className="text-muted-foreground">
                  Your personal evolution journey, guided by the wisdom of your future self.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Features</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link href="/signup" className="hover:text-primary transition-colors">Mentor Chat</Link></li>
                  <li><Link href="/signup" className="hover:text-primary transition-colors">Growth Roadmap</Link></li>
                  <li><Link href="/signup" className="hover:text-primary transition-colors">Daily Reflection</Link></li>
                  <li><Link href="/signup" className="hover:text-primary transition-colors">Wisdom Library</Link></li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Connect</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link href="/signup" className="hover:text-primary transition-colors">Sign Up</Link></li>
                  <li><Link href="/login" className="hover:text-primary transition-colors">Sign In</Link></li>
                  <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
                  <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                </ul>
              </div>
            </div>
            
            <div className="pt-8 border-t border-border/50 text-center text-muted-foreground">
              <p>&copy; {new Date().getFullYear()} Aura. A sacred space for personal evolution.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}