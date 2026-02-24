import { api } from "encore.dev/api";
import db from "../db";

interface BookCoachParams {
  coachId: number;
  athleteName: string;
  athleteEmail: string;
  bookingDate: Date;
  durationHours: number;
}

interface Booking {
  id: number;
  coachId: number;
  athleteName: string;
  athleteEmail: string;
  bookingDate: Date;
  durationHours: number;
  status: string;
  createdAt: Date;
}

// Creates a booking request for a coach.
export const book = api<BookCoachParams, Booking>(
  { expose: true, method: "POST", path: "/coaches/book" },
  async (params) => {
    const row = await db.queryRow<any>`
      INSERT INTO bookings (coach_id, athlete_name, athlete_email, booking_date, duration_hours)
      VALUES (${params.coachId}, ${params.athleteName}, ${params.athleteEmail}, 
              ${params.bookingDate}, ${params.durationHours})
      RETURNING *
    `;

    return {
      id: row.id,
      coachId: row.coach_id,
      athleteName: row.athlete_name,
      athleteEmail: row.athlete_email,
      bookingDate: row.booking_date,
      durationHours: row.duration_hours,
      status: row.status,
      createdAt: row.created_at,
    };
  }
);
