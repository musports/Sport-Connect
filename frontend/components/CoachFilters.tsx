import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface CoachFiltersProps {
  selectedSport: string | undefined;
  onSportChange: (sport: string | undefined) => void;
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

export function CoachFilters({ selectedSport, onSportChange }: CoachFiltersProps) {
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
      {selectedSport && (
        <Button variant="outline" onClick={() => onSportChange(undefined)}>
          Clear Filter
        </Button>
      )}
    </div>
  );
}
