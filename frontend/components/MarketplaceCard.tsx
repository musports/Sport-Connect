import type { MarketplaceItem } from "~backend/marketplace/list";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, User } from "lucide-react";

interface MarketplaceCardProps {
  item: MarketplaceItem;
}

export function MarketplaceCard({ item }: MarketplaceCardProps) {
  return (
    <Card className="transition-all hover:shadow-lg">
      <CardHeader>
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-lg line-clamp-1">{item.title}</h3>
          {item.sold && <Badge variant="secondary">Sold</Badge>}
        </div>
        <div className="flex gap-2">
          <Badge variant="outline">{item.category}</Badge>
          <Badge variant="outline">{item.condition}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {item.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {item.description}
          </p>
        )}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <User className="h-4 w-4" />
          {item.sellerName}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          {item.location}
        </div>
        <div className="pt-2 border-t">
          <p className="text-2xl font-bold">${item.price.toFixed(2)}</p>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" disabled={item.sold}>
          {item.sold ? "Sold Out" : "Contact Seller"}
        </Button>
      </CardFooter>
    </Card>
  );
}
