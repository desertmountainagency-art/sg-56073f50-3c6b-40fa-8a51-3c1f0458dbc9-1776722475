import { useState, useEffect } from "react";
import { journalService } from "@/services/journalService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Save, ArrowLeft, X, Sparkles } from "lucide-react";
import { useRouter } from "next/router";

interface JournalEditorProps {
  entryId?: string;
}

export function JournalEditor({ entryId }: JournalEditorProps) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [honoredMoment, setHonoredMoment] = useState("");
  const [clarityMoment, setClarityMoment] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(!!entryId);
  const [isQuickCapture, setIsQuickCapture] = useState(false);

  useEffect(() => {
    if (entryId) {
      loadEntry();
    }
  }, [entryId]);

  const loadEntry = async () => {
    if (!entryId) return;
    
    try {
      setLoading(true);
      const entry = await journalService.getEntry(entryId);
      if (entry) {
        setTitle(entry.title || "");
        
        const parts = entry.content.split("\n\n");
        if (parts.length >= 2) {
          setHonoredMoment(parts[0].replace("What moment honored me today?\n", ""));
          setClarityMoment(parts[1].replace("Where did clarity arrive?\n", ""));
        } else {
          setHonoredMoment(entry.content);
        }
        
        setTags(entry.tags.map(t => t.name));
      }
    } catch (error) {
      console.error("Failed to load entry:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!honoredMoment.trim() && !clarityMoment.trim()) return;

    const content = isQuickCapture 
      ? honoredMoment
      : `What moment honored me today?\n${honoredMoment}\n\nWhere did clarity arrive?\n${clarityMoment}`;

    try {
      setSaving(true);
      if (entryId) {
        await journalService.updateEntry(entryId, title, content, tags);
      } else {
        await journalService.createEntry(title, content, tags);
      }
      router.push("/journal");
    } catch (error) {
      console.error("Failed to save entry:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };

  if (loading) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        Loading reflection...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={() => router.push("/journal")}
          className="gap-2 rounded-full"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Reflections
        </Button>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setIsQuickCapture(!isQuickCapture)}
            className="gap-2 rounded-full ghost-border"
          >
            <Sparkles className="h-4 w-4" />
            {isQuickCapture ? "Full Reflection" : "Quick Capture"}
          </Button>
          <Button
            onClick={handleSave}
            disabled={(!honoredMoment.trim() && !clarityMoment.trim()) || saving}
            className="gap-2 rounded-full px-6 bg-gradient-to-r from-primary to-primary-container hover:opacity-90 ambient-shadow"
          >
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Reflection"}
          </Button>
        </div>
      </div>

      <Card className="surface-high rounded-3xl">
        <CardHeader className="pb-6">
          <CardTitle>
            <Input
              type="text"
              placeholder={isQuickCapture ? "Micro-victory title (optional)" : "Reflection title (optional)"}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-3xl font-serif text-primary border-0 px-0 focus-visible:ring-0 bg-transparent"
            />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          {isQuickCapture ? (
            <div className="space-y-3">
              <label className="text-sm font-medium text-muted-foreground block">
                Capture a fleeting moment
              </label>
              <Textarea
                placeholder="A quick thought, insight, or micro-victory..."
                value={honoredMoment}
                onChange={(e) => setHonoredMoment(e.target.value)}
                className="min-h-[200px] text-base leading-loose resize-none border-0 focus-visible:ring-0 bg-transparent"
              />
            </div>
          ) : (
            <>
              <div className="space-y-3">
                <label className="text-base font-serif text-primary block">
                  What moment honored me today?
                </label>
                <Textarea
                  placeholder="Reflect on a moment worth celebrating..."
                  value={honoredMoment}
                  onChange={(e) => setHonoredMoment(e.target.value)}
                  className="min-h-[250px] text-base leading-loose resize-none border-0 focus-visible:ring-0 bg-transparent"
                />
              </div>

              <div className="h-px bg-gradient-to-r from-transparent via-muted to-transparent" />

              <div className="space-y-3">
                <label className="text-base font-serif text-primary block">
                  Where did clarity arrive?
                </label>
                <Textarea
                  placeholder="Capture the insight before it fades..."
                  value={clarityMoment}
                  onChange={(e) => setClarityMoment(e.target.value)}
                  className="min-h-[250px] text-base leading-loose resize-none border-0 focus-visible:ring-0 bg-transparent"
                />
              </div>
            </>
          )}

          <div className="space-y-4 pt-6 border-t border-muted">
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Badge key={tag} className="gap-2 pr-2 bg-secondary text-secondary-foreground rounded-full px-4 py-2">
                  {tag}
                  <button
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:text-destructive transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <Input
              type="text"
              placeholder="Add theme tags (career, relationships, inner peace)..."
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
              className="max-w-md surface-low ghost-border rounded-2xl"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}