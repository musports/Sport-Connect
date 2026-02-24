import { api } from "encore.dev/api";
import db from "../db";
import type { Coach } from "./list";

interface CreateCoachParams {
  name: string;
  sport: string;
  bio?: string;
  experienceYears: number;
  hourlyRate: number;
  location: string;
  imageUrl?: string;
  clubName?: string;
}

// Creates a new coach profile.
export const create = api<CreateCoachParams, Coach>(
  { expose: true, method: "POST", path: "/coaches" },
  async (params) => {
    const row = await db.queryRow<any>`
      INSERT INTO coaches (name, sport, bio, experience_years, hourly_rate, location, image_url, club_name)
      VALUES (${params.name}, ${params.sport}, ${params.bio ?? null}, ${params.experienceYears}, 
              ${params.hourlyRate}, ${params.location}, ${params.imageUrl ?? null}, ${params.clubName ?? null})
      RETURNING *
    `;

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
