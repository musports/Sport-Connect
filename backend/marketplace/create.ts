import { api } from "encore.dev/api";
import db from "../db";
import type { MarketplaceItem } from "./list";

interface CreateItemParams {
  title: string;
  description?: string;
  category: string;
  price: number;
  condition: string;
  sellerName: string;
  location: string;
  imageUrl?: string;
}

// Creates a new marketplace listing.
export const create = api<CreateItemParams, MarketplaceItem>(
  { expose: true, method: "POST", path: "/marketplace" },
  async (params) => {
    const row = await db.queryRow<any>`
      INSERT INTO marketplace_items (title, description, category, price, condition, seller_name, location, image_url)
      VALUES (${params.title}, ${params.description ?? null}, ${params.category}, ${params.price},
              ${params.condition}, ${params.sellerName}, ${params.location}, ${params.imageUrl ?? null})
      RETURNING *
    `;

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
);
