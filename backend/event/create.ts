import { api, APIError } from "encore.dev/api";
import { getAuthData } from "~encore/auth";
import db from "../db";
import type { Event } from "./list";

interface CreateEventParams {
  title: string;
  description?: string;
  sport: string;
  eventDate: Date;
  eventEndDate?: Date;
  location: string;
  maxParticipants?: number;
  price: number;
  imageUrl?: string;
}

// Creates a new sports event.
export const create = api<CreateEventParams, Event>(
  { auth: true, expose: true, method: "POST", path: "/events" },
  async (params) => {
    const auth = getAuthData()!;
    
    if (!auth.isCoach && !auth.isDeveloper) {
      throw APIError.permissionDenied("only coaches and developers can create events");
    }
    const row = await db.queryRow<any>`
      INSERT INTO events (title, description, sport, event_date, event_end_date, location, max_participants, price, image_url, created_by)
      VALUES (${params.title}, ${params.description ?? null}, ${params.sport}, ${params.eventDate}, ${params.eventEndDate ?? null},
              ${params.location}, ${params.maxParticipants ?? null}, ${params.price}, ${params.imageUrl ?? null}, ${auth.userID})
      RETURNING *
    `;

    return {
      id: row.id,
      title: row.title,
      description: row.description,
      sport: row.sport,
      eventDate: row.event_date,
      eventEndDate: row.event_end_date,
      location: row.location,
      maxParticipants: row.max_participants,
      currentParticipants: row.current_participants,
      price: row.price,
      imageUrl: row.image_url,
      createdAt: row.created_at,
    };
  }
);
