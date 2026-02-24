import { useState, useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import backend from "~backend/client";
import { useBackend } from "@/lib/backend";
import type { Event } from "~backend/event/list";
import { EventCard } from "../components/EventCard";
import { CreateEventDialog } from "../components/CreateEventDialog";
import { Loader2, Search, Plus } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [canCreateEvent, setCanCreateEvent] = useState(false);
  const { toast } = useToast();
  const { user, isSignedIn } = useUser();
  const authenticatedBackend = useBackend();

  useEffect(() => {
    loadEvents();
  }, []);

  useEffect(() => {
    async function checkPermissions() {
      if (!isSignedIn) {
        setCanCreateEvent(false);
        return;
      }
      
      try {
        const userInfo = await authenticatedBackend.auth.getUserInfo();
        setCanCreateEvent(userInfo.isCoach || userInfo.isDeveloper);
      } catch (error) {
        setCanCreateEvent(false);
      }
    }
    checkPermissions();
  }, [isSignedIn]);

  async function loadEvents() {
    try {
      setLoading(true);
      const response = await backend.event.list({});
      setEvents(response.events);
    } catch (error) {
      console.error("Failed to load events:", error);
      toast({
        title: "Error",
        description: "Failed to load events. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  const filteredEvents = events.filter((event) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      event.title.toLowerCase().includes(query) ||
      event.sport.toLowerCase().includes(query)
    );
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Sports Events</h1>
          <p className="text-muted-foreground">
            Discover and join exciting sports events in your area
          </p>
        </div>
        {canCreateEvent && (
          <Button onClick={() => setShowCreateDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </Button>
        )}
      </div>

      <div className="mb-8 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by event name or sport..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground">No events found</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} onRegister={loadEvents} />
          ))}
        </div>
      )}

      <CreateEventDialog
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
        onSuccess={loadEvents}
      />
    </div>
  );
}
