import { api, APIError } from "encore.dev/api";
import db from "../db";

interface RegisterEventParams {
  eventId: number;
}

interface RegisterEventResponse {
  success: boolean;
  currentParticipants: number;
}

// Registers a participant for an event.
export const register = api<RegisterEventParams, RegisterEventResponse>(
  { expose: true, method: "POST", path: "/events/:eventId/register" },
  async ({ eventId }) => {
    const event = await db.queryRow<any>`
      SELECT * FROM events WHERE id = ${eventId}
    `;

    if (!event) {
      throw APIError.notFound("event not found");
    }

    if (event.max_participants && event.current_participants >= event.max_participants) {
      throw APIError.resourceExhausted("event is full");
    }

    await db.exec`
      UPDATE events 
      SET current_participants = current_participants + 1 
      WHERE id = ${eventId}
    `;

    return {
      success: true,
      currentParticipants: event.current_participants + 1,
    };
  }
);
