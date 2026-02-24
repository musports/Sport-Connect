import type { Event } from "~backend/event/list";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import backend from "~backend/client";
import { useToast } from "@/components/ui/use-toast";

interface EventCardProps {
  event: Event;
  onRegister: () => void;
}

export function EventCard({ event, onRegister }: EventCardProps) {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const isFull = event.maxParticipants !== null && event.currentParticipants >= event.maxParticipants;
  const isPast = new Date(event.eventDate) < new Date();

  async function handleRegister() {
    try {
      setLoading(true);
      await backend.event.register({ eventId: event.id });
      toast({
        title: "Registration Successful",
        description: "You've been registered for this event!",
      });
      onRegister();
    } catch (error) {
      console.error("Failed to register for event:", error);
      toast({
        title: "Error",
        description: "Failed to register. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  const formatTime = (date: Date) => format(new Date(date), "p");
  const formatDate = (date: Date) => format(new Date(date), "PPP");

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <div className="aspect-video bg-gradient-to-br from-green-500 to-green-700 relative overflow-hidden">
        {event.imageUrl ? (
          <img 
            src={event.imageUrl} 
            alt={event.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white text-2xl font-bold p-4 text-center">
            {event.title}
          </div>
        )}
      </div>
      
      <CardContent className="p-4">
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold text-lg mb-1">{event.title}</h3>
            <Badge variant="secondary" className="text-xs">
              {event.sport}
            </Badge>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{event.location}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 flex-shrink-0" />
            <div>
              <div>{formatDate(event.eventDate)}</div>
              <div className="text-xs">
                {formatTime(event.eventDate)}
                {event.eventEndDate && ` - ${formatTime(event.eventEndDate)}`}
              </div>
            </div>
          </div>

          <Button
            className="w-full mt-2"
            size="sm"
            onClick={handleRegister}
            disabled={loading || isFull || isPast}
          >
            {isPast ? "Event Passed" : isFull ? "Event Full" : loading ? "Registering..." : "Register"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
