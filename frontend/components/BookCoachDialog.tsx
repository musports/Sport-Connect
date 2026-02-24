import { useState } from "react";
import type { Coach } from "~backend/coach/list";
import backend from "~backend/client";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";

interface BookCoachDialogProps {
  coach: Coach;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BookCoachDialog({ coach, open, onOpenChange }: BookCoachDialogProps) {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("1");
  const { toast } = useToast();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setLoading(true);
      await backend.coach.book({
        coachId: coach.id,
        athleteName: name,
        athleteEmail: email,
        bookingDate: new Date(date),
        durationHours: parseInt(duration),
      });
      toast({
        title: "Booking Requested",
        description: "Your booking request has been submitted successfully!",
      });
      onOpenChange(false);
      setName("");
      setEmail("");
      setDate("");
      setDuration("1");
    } catch (error) {
      console.error("Failed to book coach:", error);
      toast({
        title: "Error",
        description: "Failed to submit booking. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Book a Session with {coach.name}</DialogTitle>
          <DialogDescription>
            Fill in your details to request a coaching session
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Your Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="date">Preferred Date & Time</Label>
            <Input
              id="date"
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="duration">Duration (hours)</Label>
            <Input
              id="duration"
              type="number"
              min="1"
              max="8"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              required
            />
          </div>
          <div className="pt-2 border-t">
            <p className="text-sm text-muted-foreground">
              Estimated cost: <span className="font-semibold text-foreground">${coach.hourlyRate * parseInt(duration || "1")}</span>
            </p>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Request Booking"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
