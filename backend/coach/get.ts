import { api, APIError } from "encore.dev/api";
import db from "../db";
import type { Coach } from "./list";

interface GetCoachParams {
  id: number;
}

// Retrieves a single coach by ID.
export const get = api<GetCoachParams, Coach>(
  { expose: true, method: "GET", path: "/coaches/:id" },
  async ({ id }) => {
    const row = await db.queryRow<any>`
      SELECT * FROM coaches WHERE id = ${id}
    `;

    if (!row) {
      throw APIError.notFound("coach not found");
    }

    return {
      id: row.id,
      name: row.name,
      sport: row.sport,
      bio: row.bio,
      experienceYears: row.experience_years,
      hourlyRate: row.hourly_rate,
      location: row.location,
      imageUrl: row.image_url,
      clubName: row.club_name,
      rating: row.rating,
      totalReviews: row.total_reviews,
      createdAt: row.created_at,
    };
  }
);
