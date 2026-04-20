import { useState, useEffect } from "react";
import { journalService, type JournalEntryWithTags } from "@/services/journalService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Trash2, Calendar, List } from "lucide-react";
import { useRouter } from "next/router";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";

export function JournalList() {
  const router = useRouter();
  const [entries, setEntries] = useState<JournalEntryWithTags[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  useEffect(() => {
    loadEntries();
  }, [searchQuery]);

  const loadEntries = async () => {
    try {
      setLoading(true);
      const data = await journalService.getEntries(searchQuery);
      setEntries(data);
    } catch (error) {
      console.error("Failed to load entries:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this reflection?")) return;
    
    try {
      await journalService.deleteEntry(id);
      setEntries(prev => prev.filter(e => e.id !== id));
    } catch (error) {
      console.error("Failed to delete entry:", error);
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  };

  const getEntriesForDate = (date: Date) => {
    return entries.filter(entry => {
      const entryDate = new Date(entry.created_at);
      return entryDate.toDateString() === date.toDateString();
    });
  };

  const getDatesWithEntries = () => {
    return entries.map(entry => new Date(entry.created_at));
  };

  const entriesForSelectedDate = selectedDate ? getEntriesForDate(selectedDate) : [];

  return (
    <div className="space-y-8">
      <div className="flex gap-4 items-center flex-wrap">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search reflections..."
            className="pl-12 h-14 surface-low ghost-border rounded-2xl"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setViewMode(viewMode === "list" ? "calendar" : "list")}
            className="gap-2 h-14 px-6 rounded-full ghost-border"
          >
            {viewMode === "list" ? (
              <>
                <Calendar className="h-5 w-5" />
                Calendar
              </>
            ) : (
              <>
                <List className="h-5 w-5" />
                List
              </>
            )}
          </Button>
          <Button 
            onClick={() => router.push("/journal/new")} 
            className="gap-2 h-14 px-6 rounded-full bg-gradient-to-r from-primary to-primary-container hover:opacity-90 ambient-shadow"
          >
            <Plus className="h-5 w-5" />
            New Reflection
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-16 text-muted-foreground">
          Loading reflections...
        </div>
      ) : viewMode === "calendar" ? (
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="surface-high rounded-3xl">
            <CardContent className="pt-6">
              <CalendarComponent
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                modifiers={{
                  hasEntry: getDatesWithEntries()
                }}
                modifiersClassNames={{
                  hasEntry: "bg-accent/20 text-accent font-semibold"
                }}
                className="rounded-2xl border-0"
              />
            </CardContent>
          </Card>

          <div className="space-y-4">
            {selectedDate && (
              <div className="text-center mb-6">
                <h3 className="text-2xl font-serif text-primary mb-1">
                  {selectedDate.toLocaleDateString("en-US", { 
                    weekday: "long",
                    month: "long", 
                    day: "numeric",
                    year: "numeric"
                  })}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {entriesForSelectedDate.length} {entriesForSelectedDate.length === 1 ? "reflection" : "reflections"}
                </p>
              </div>
            )}
            
            {entriesForSelectedDate.length === 0 ? (
              <Card className="surface-high rounded-3xl">
                <CardContent className="py-16 text-center">
                  <p className="text-muted-foreground mb-6">
                    No reflections for this day
                  </p>
                  <Button 
                    onClick={() => router.push("/journal/new")} 
                    variant="outline" 
                    className="gap-2 rounded-full px-6 ghost-border"
                  >
                    <Plus className="h-4 w-4" />
                    Create reflection
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {entriesForSelectedDate.map((entry) => (
                  <Card
                    key={entry.id}
                    className="hover:surface-highest transition-all duration-300 cursor-pointer surface-high rounded-3xl"
                    onClick={() => router.push(`/journal/${entry.id}`)}
                  >
                    <CardHeader>
                      <div className="flex justify-between items-start gap-4">
                        <CardTitle className="text-lg font-serif text-primary leading-tight">
                          {entry.title || "Untitled Reflection"}
                        </CardTitle>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(entry.id);
                          }}
                          className="text-muted-foreground hover:text-destructive rounded-full flex-shrink-0"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
                        {entry.content}
                      </p>
                      {entry.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {entry.tags.map((tag) => (
                            <Badge key={tag.id} className="bg-secondary text-secondary-foreground rounded-full px-3 py-1">
                              {tag.name}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : entries.length === 0 ? (
        <Card className="surface-high rounded-3xl">
          <CardContent className="py-16 text-center">
            <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
              {searchQuery ? "No reflections found matching your search." : "Your daily reflection journey begins here."}
            </p>
            {!searchQuery && (
              <Button 
                onClick={() => router.push("/journal/new")} 
                variant="outline" 
                className="gap-2 rounded-full px-6 ghost-border"
              >
                <Plus className="h-4 w-4" />
                Begin your first reflection
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {entries.map((entry) => (
            <Card
              key={entry.id}
              className="hover:surface-highest transition-all duration-300 cursor-pointer surface-high rounded-3xl"
              onClick={() => router.push(`/journal/${entry.id}`)}
            >
              <CardHeader>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-xl font-serif text-primary mb-2 leading-tight">
                      {entry.title || "Untitled Reflection"}
                    </CardTitle>
                    <CardDescription>
                      {formatDate(entry.created_at)}
                    </CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(entry.id);
                    }}
                    className="text-muted-foreground hover:text-destructive rounded-full"
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-3 mb-4 leading-relaxed">
                  {entry.content}
                </p>
                {entry.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <Badge key={tag.id} className="bg-secondary text-secondary-foreground rounded-full px-3 py-1">
                        {tag.name}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}