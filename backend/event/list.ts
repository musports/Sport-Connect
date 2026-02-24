import { api } from "encore.dev/api";
import { Query } from "encore.dev/api";
import db from "../db";

export interface Event {
  id: number;
  title: string;
  description: string | null;
  sport: string;
  eventDate: Date;
  eventEndDate: Date | null;
  location: string;
  maxParticipants: number | null;
  currentParticipants: number;
  price: number;
  imageUrl: string | null;
  createdAt: Date;
}

interface ListEventsParams {
  sport?: Query<string>;
  upcoming?: Query<boolean>;
}

interface ListEventsResponse {
  events: Event[];
}

// Lists all events, optionally filtered by sport and time.
export const list = api<ListEventsParams, ListEventsResponse>(
  { expose: true, method: "GET", path: "/events" },
  async ({ sport, upcoming }) => {
    const events: Event[] = [];
    const now = new Date();

    if (sport && upcoming) {
      const rows = db.query<any>`
        SELECT * FROM events 
        WHERE sport = ${sport} AND event_date > ${now}
        ORDER BY event_date ASC
      `;
      for await (const row of rows) {
        events.push(mapEvent(row));
      }
    } else if (sport) {
      const rows = db.query<any>`
        SELECT * FROM events 
        WHERE sport = ${sport}
        ORDER BY event_date DESC
      `;
      for await (const row of rows) {
        events.push(mapEvent(row));
      }
    } else if (upcoming) {
      const rows = db.query<any>`
        SELECT * FROM events 
        WHERE event_date > ${now}
        ORDER BY event_date ASC
      `;
      for await (const row of rows) {
        events.push(mapEvent(row));
      }
    } else {
      const rows = db.query<any>`
        SELECT * FROM events 
        ORDER BY event_date DESC
      `;
      for await (const row of rows) {
        events.push(mapEvent(row));
      }
    }

    return { events };
  }
);

function mapEvent(row: any): Event {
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
