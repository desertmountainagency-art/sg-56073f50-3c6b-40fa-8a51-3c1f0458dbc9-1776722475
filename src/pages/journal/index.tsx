import { SEO } from "@/components/SEO";
import { JournalList } from "@/components/JournalList";

export default function DailyReflectionPage() {
  return (
    <>
      <SEO
        title="Daily Reflection - Aura"
        description="Honor your micro-victories and capture moments of clarity before they fade"
      />
      <div className="min-h-screen bg-background">
        <div className="container max-w-4xl mx-auto px-4 py-8">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-serif font-bold text-primary mb-3">
              Daily Reflection
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              A dedicated space to honor your micro-victories and capture moments of clarity before they fade
            </p>
          </div>
          <JournalList />
        </div>
      </div>
    </>
  );
}