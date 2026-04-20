import { SEO } from "@/components/SEO";
import { JournalEditor } from "@/components/JournalEditor";

export default function NewReflectionPage() {
  return (
    <>
      <SEO
        title="New Reflection - Aura"
        description="Capture a moment of clarity"
      />
      <div className="min-h-screen bg-background">
        <div className="container max-w-4xl mx-auto px-4 py-8">
          <JournalEditor />
        </div>
      </div>
    </>
  );
}