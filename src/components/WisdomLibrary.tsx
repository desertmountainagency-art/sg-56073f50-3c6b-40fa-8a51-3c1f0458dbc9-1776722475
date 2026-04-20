import { useState, useEffect } from "react";
import { journalService, type JournalEntryWithTags } from "@/services/journalService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Pin, LayoutGrid, Clock, Sparkles } from "lucide-react";
import { useRouter } from "next/router";

export function WisdomLibrary() {
  const router = useRouter();
  const [entries, setEntries] = useState<JournalEntryWithTags[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEntries();
  }, [searchQuery]);

  const loadEntries = async () => {
    try {
      setLoading(true);
      const data = await journalService.getEntries(searchQuery);
      setEntries(data);
    } catch (error) {
      console.error("Failed to load wisdom entries:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTogglePin = async (e: React.MouseEvent, id: string, currentPinned: boolean) => {
    e.stopPropagation();
    try {
      await journalService.togglePin(id, !currentPinned);
      setEntries(prev => 
        prev.map(entry => 
          entry.id === id ? { ...entry, is_pinned: !currentPinned } : entry
        )
      );
    } catch (error) {
      console.error("Failed to pin entry:", error);
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  };

  const pinnedEntries = entries.filter(e => e.is_pinned);

  if (loading) {
    return <div className="text-center py-20 text-muted-foreground text-lg">Gathering your insights...</div>;
  }

  return (
    <div className="space-y-8 fade-in-up" style={{ animationDelay: "0.1s" }}>
      <div className="relative max-w-2xl mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search your echoes of clarity, past reflections, or themes..."
          className="pl-12 h-14 surface-low ghost-border rounded-full text-lg w-full ambient-shadow focus-visible:ring-primary/20"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <Tabs defaultValue="gallery" className="w-full">
        <div className="flex justify-center mb-8">
          <TabsList className="surface-high p-1 rounded-full border border-border/40">
            <TabsTrigger value="gallery" className="rounded-full px-6 py-2.5 text-base gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
              <LayoutGrid className="h-4 w-4" />
              Gallery
            </TabsTrigger>
            <TabsTrigger value="echoes" className="rounded-full px-6 py-2.5 text-base gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
              <Sparkles className="h-4 w-4" />
              Echoes of Clarity
            </TabsTrigger>
            <TabsTrigger value="timeline" className="rounded-full px-6 py-2.5 text-base gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
              <Clock className="h-4 w-4" />
              Timeline
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="gallery" className="mt-0 outline-none">
          {entries.length === 0 ? (
            <div className="text-center py-24 surface-low rounded-3xl border border-border/50">
              <p className="text-xl text-muted-foreground mb-4">Your library is currently empty.</p>
              <Button onClick={() => router.push("/journal/new")} variant="outline" className="rounded-full">
                Add a Reflection
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {entries.map(entry => (
                <Card 
                  key={entry.id} 
                  className="surface hover:surface-high cursor-pointer transition-all duration-300 rounded-3xl overflow-hidden group border-border/40 hover:ambient-shadow"
                  onClick={() => router.push(`/journal/${entry.id}`)}
                >
                  <CardHeader className="pb-3 relative">
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`absolute top-4 right-4 h-8 w-8 rounded-full ${entry.is_pinned ? "text-accent opacity-100" : "text-muted-foreground opacity-0 group-hover:opacity-100"} hover:text-accent hover:bg-accent/10 transition-all`}
                      onClick={(e) => handleTogglePin(e, entry.id, !!entry.is_pinned)}
                    >
                      <Pin className={`h-4 w-4 ${entry.is_pinned ? "fill-current" : ""}`} />
                    </Button>
                    <div className="text-xs font-medium tracking-wider text-muted-foreground mb-2 uppercase">
                      {entry.type === "insight" ? "Mentor Insight" : "Reflection"}
                    </div>
                    <CardTitle className="text-xl font-serif text-primary leading-tight pr-8">
                      {entry.title || "Untitled Reflection"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-4 leading-relaxed mb-4">
                      {entry.content}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {entry.tags.map(tag => (
                        <Badge key={tag.id} variant="secondary" className="bg-secondary/50 text-secondary-foreground text-xs rounded-full">
                          {tag.name}
                        </Badge>
                      ))}
                    </div>
                    <div className="text-xs text-muted-foreground/70 mt-4 pt-4 border-t border-border/40">
                      {formatDate(entry.created_at)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="echoes" className="mt-0 outline-none">
          {pinnedEntries.length === 0 ? (
            <div className="text-center py-24 surface-low rounded-3xl border border-border/50">
              <Sparkles className="h-12 w-12 text-accent mx-auto mb-4 opacity-50" />
              <p className="text-xl text-primary font-serif mb-2">No echoes captured yet.</p>
              <p className="text-muted-foreground">Pin a reflection to save it as a breakthrough moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {pinnedEntries.map(entry => (
                <div 
                  key={entry.id} 
                  className="relative p-[1px] rounded-3xl bg-gradient-to-b from-accent/40 via-transparent to-transparent cursor-pointer group"
                  onClick={() => router.push(`/journal/${entry.id}`)}
                >
                  <div className="absolute inset-0 bg-accent/5 rounded-3xl blur-xl transition-opacity opacity-0 group-hover:opacity-100"></div>
                  <div className="surface-high p-8 rounded-3xl h-full relative z-10">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-6 right-6 h-8 w-8 rounded-full text-accent hover:bg-accent/10"
                      onClick={(e) => handleTogglePin(e, entry.id, true)}
                    >
                      <Pin className="h-4 w-4 fill-current" />
                    </Button>
                    <CardTitle className="text-2xl font-serif text-primary mb-4 pr-8">
                      {entry.title || "Echo of Clarity"}
                    </CardTitle>
                    <p className="text-base text-foreground/80 leading-loose mb-6">
                      {entry.content}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex gap-2">
                        {entry.tags.map(tag => (
                          <Badge key={tag.id} variant="outline" className="border-accent/30 text-accent-foreground text-xs rounded-full bg-accent/5">
                            {tag.name}
                          </Badge>
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground font-serif italic">
                        {formatDate(entry.created_at)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="timeline" className="mt-0 outline-none">
          <div className="max-w-3xl mx-auto relative pl-8 md:pl-0">
            {/* Vertical timeline line */}
            <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-px bg-border/50 -translate-x-1/2"></div>
            
            <div className="space-y-12">
              {entries.map((entry, index) => (
                <div key={entry.id} className={`relative flex items-center md:justify-between ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary -translate-x-1/2 z-10 shadow-[0_0_0_4px_var(--background)]"></div>
                  
                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block w-5/12"></div>
                  
                  {/* Content Card */}
                  <div className="w-full md:w-5/12 pl-12 md:pl-0 cursor-pointer" onClick={() => router.push(`/journal/${entry.id}`)}>
                    <Card className="surface hover:surface-high transition-all border-border/40 hover:ambient-shadow rounded-2xl group">
                      <CardContent className="p-6">
                        <div className="text-xs font-serif text-primary/70 mb-2">
                          {formatDate(entry.created_at)}
                        </div>
                        <h4 className="text-lg font-serif text-primary font-semibold mb-2 group-hover:text-accent transition-colors">
                          {entry.title || (entry.type === "insight" ? "Mentor Insight" : "Daily Reflection")}
                        </h4>
                        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                          {entry.content}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}