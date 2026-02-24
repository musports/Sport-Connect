import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface EventFiltersProps {
  selectedSport: string | undefined;
  upcomingOnly: boolean;
  onSportChange: (sport: string | undefined) => void;
  onUpcomingChange: (upcoming: boolean) => void;
}

const SPORTS = [
  "Basketball",
  "Soccer",
  "Tennis",
  "Swimming",
  "Running",
  "Cycling",
  "Golf",
  "Volleyball",
  "Baseball",
  "Fitness",
];

export function EventFilters({
  selectedSport,
  upcomingOnly,
  onSportChange,
  onUpcomingChange,
}: EventFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 mb-6">
      <Select value={selectedSport ?? ""} onValueChange={(v) => onSportChange(v || undefined)}>
        <SelectTrigger className="w-[200px]">
          <SelectValue placeholder="All Sports" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="">All Sports</SelectItem>
          {SPORTS.map((sport) => (
            <SelectItem key={sport} value={sport}>
              {sport}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div className="flex items-center gap-2">
        <Switch
          id="upcoming"
          checked={upcomingOnly}
          onCheckedChange={onUpcomingChange}
        />
        <Label htmlFor="upcoming">Upcoming only</Label>
      </div>
      {selectedSport && (
        <Button variant="outline" onClick={() => onSportChange(undefined)}>
          Clear Filter
        </Button>
      )}
    </div>
  );
}
