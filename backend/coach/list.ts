import { api } from "encore.dev/api";
import { Query } from "encore.dev/api";
import db from "../db";

export interface Coach {
  id: number;
  name: string;
  sport: string;
  bio: string | null;
  experienceYears: number;
  hourlyRate: number;
  location: string;
  imageUrl: string | null;
  clubName: string | null;
  rating: number;
  totalReviews: number;
  createdAt: Date;
}

interface ListCoachesParams {
  sport?: Query<string>;
  limit?: Query<number>;
}

interface ListCoachesResponse {
  coaches: Coach[];
}

// Lists all coaches, optionally filtered by sport.
export const list = api<ListCoachesParams, ListCoachesResponse>(
  { expose: true, method: "GET", path: "/coaches" },
  async ({ sport, limit }) => {
    const limitVal = limit ?? 50;
    const coaches: Coach[] = [];

    if (sport) {
      const rows = db.query<any>`
        SELECT * FROM coaches 
        WHERE sport = ${sport}
        ORDER BY rating DESC, created_at DESC
        LIMIT ${limitVal}
      `;
      for await (const row of rows) {
        coaches.push(mapCoach(row));
      }
    } else {
      const rows = db.query<any>`
        SELECT * FROM coaches 
        ORDER BY rating DESC, created_at DESC
        LIMIT ${limitVal}
      `;
      for await (const row of rows) {
        coaches.push(mapCoach(row));
      }
    }

    return { coaches };
  }
);

function mapCoach(row: any): Coach {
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
