import { api } from "encore.dev/api";
import { Query } from "encore.dev/api";
import db from "../db";

export interface MarketplaceItem {
  id: number;
  title: string;
  description: string | null;
  category: string;
  price: number;
  condition: string;
  sellerName: string;
  location: string;
  imageUrl: string | null;
  sold: boolean;
  createdAt: Date;
}

interface ListItemsParams {
  category?: Query<string>;
  availableOnly?: Query<boolean>;
}

interface ListItemsResponse {
  items: MarketplaceItem[];
}

// Lists all marketplace items, optionally filtered by category and availability.
export const list = api<ListItemsParams, ListItemsResponse>(
  { expose: true, method: "GET", path: "/marketplace" },
  async ({ category, availableOnly }) => {
    const items: MarketplaceItem[] = [];

    if (category && availableOnly) {
      const rows = db.query<any>`
        SELECT * FROM marketplace_items 
        WHERE category = ${category} AND sold = false
        ORDER BY created_at DESC
      `;
      for await (const row of rows) {
        items.push(mapItem(row));
      }
    } else if (category) {
      const rows = db.query<any>`
        SELECT * FROM marketplace_items 
        WHERE category = ${category}
        ORDER BY created_at DESC
      `;
      for await (const row of rows) {
        items.push(mapItem(row));
      }
    } else if (availableOnly) {
      const rows = db.query<any>`
        SELECT * FROM marketplace_items 
        WHERE sold = false
        ORDER BY created_at DESC
      `;
      for await (const row of rows) {
        items.push(mapItem(row));
      }
    } else {
      const rows = db.query<any>`
        SELECT * FROM marketplace_items 
        ORDER BY created_at DESC
      `;
      for await (const row of rows) {
        items.push(mapItem(row));
      }
    }

    return { items };
  }
);

function mapItem(row: any): MarketplaceItem {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    price: row.price,
    condition: row.condition,
    sellerName: row.seller_name,
    location: row.location,
    imageUrl: row.image_url,
    sold: row.sold,
    createdAt: row.created_at,
  };
}
