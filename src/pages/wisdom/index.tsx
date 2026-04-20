import { SEO } from "@/components/SEO";
import { WisdomLibrary } from "@/components/WisdomLibrary";

export default function WisdomLibraryPage() {
  return (
    <>
      <SEO
        title="Wisdom Library - Aura"
        description="Your sacred repository of shared insights and quiet echoes of clarity"
      />
      <div className="min-h-screen bg-background">
        <div className="container max-w-5xl mx-auto px-4 py-12">
          <div className="mb-12 text-center fade-in-up">
            <h1 className="text-5xl font-serif font-bold text-primary mb-4">
              Wisdom Library
            </h1>
            <p className="text-muted-foreground text-xl leading-relaxed max-w-2xl mx-auto">
              A sacred repository of shared insights, past reflections, and the quiet echoes of clarity discovered along your journey.
            </p>
          </div>
          <WisdomLibrary />
        </div>
      </div>
    </>
  );
}