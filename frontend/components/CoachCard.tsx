import type { Coach } from "~backend/coach/list";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, DollarSign } from "lucide-react";
import { BookCoachDialog } from "./BookCoachDialog";
import { useState } from "react";

interface CoachCardProps {
  coach: Coach;
}

export function CoachCard({ coach }: CoachCardProps) {
  const [showBooking, setShowBooking] = useState(false);

  return (
    <>
      <Card className="overflow-hidden transition-all hover:shadow-lg">
        <div className="aspect-video bg-gradient-to-br from-blue-500 to-blue-700 relative overflow-hidden">
          {coach.imageUrl ? (
            <img 
              src={coach.imageUrl} 
              alt={coach.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white text-4xl font-bold">
              {coach.name.charAt(0)}
            </div>
          )}
        </div>
        
        <CardContent className="p-4">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex-shrink-0 overflow-hidden -mt-10 border-4 border-white">
              {coach.imageUrl ? (
                <img 
                  src={coach.imageUrl} 
                  alt={coach.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white text-xl font-bold">
                  {coach.name.charAt(0)}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-base truncate">{coach.name}</h3>
              {coach.clubName && (
                <p className="text-sm text-muted-foreground truncate">{coach.clubName}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Badge variant="secondary" className="text-xs">
                  {coach.sport}
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <span className="font-semibold">${coach.hourlyRate}/hr</span>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span className="truncate">{coach.location}</span>
            </div>

            <Button 
              className="w-full mt-3" 
              size="sm"
              onClick={() => setShowBooking(true)}
            >
              Book Session
            </Button>
          </div>
        </CardContent>
      </Card>

      <BookCoachDialog
        coach={coach}
        open={showBooking}
        onOpenChange={setShowBooking}
      />
    </>
  );
}
