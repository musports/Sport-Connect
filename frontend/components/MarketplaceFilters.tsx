import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface MarketplaceFiltersProps {
  selectedCategory: string | undefined;
  availableOnly: boolean;
  onCategoryChange: (category: string | undefined) => void;
  onAvailableChange: (available: boolean) => void;
}

const CATEGORIES = [
  "Footwear",
  "Apparel",
  "Equipment",
  "Accessories",
  "Protective Gear",
  "Training Aids",
  "Technology",
  "Other",
];

export function MarketplaceFilters({
  selectedCategory,
  availableOnly,
  onCategoryChange,
  onAvailableChange,
}: MarketplaceFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 mb-6">
      <Select value={selectedCategory ?? ""} onValueChange={(v) => onCategoryChange(v || undefined)}>
        <SelectTrigger className="w-[200px]">
          <SelectValue placeholder="All Categories" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="">All Categories</SelectItem>
          {CATEGORIES.map((category) => (
            <SelectItem key={category} value={category}>
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div className="flex items-center gap-2">
        <Switch
          id="available"
          checked={availableOnly}
          onCheckedChange={onAvailableChange}
        />
        <Label htmlFor="available">Available only</Label>
      </div>
      {selectedCategory && (
        <Button variant="outline" onClick={() => onCategoryChange(undefined)}>
          Clear Filter
        </Button>
      )}
    </div>
  );
}
