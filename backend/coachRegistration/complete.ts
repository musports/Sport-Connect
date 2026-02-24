import { api } from "encore.dev/api";
import { secret } from "encore.dev/config";
import db from "../db";

const sendgridApiKey = secret("SendgridApiKey");

interface CompleteRegistrationRequest {
  name: string;
  surname: string;
  dateOfBirth: Date;
  email: string;
  phone: string;
  clubDescription: string;
  sport: string;
  trainingLocation: string;
  trainingStartTime: string;
  trainingEndTime: string;
  subscriptionPlan: "monthly" | "yearly";
}

export const complete = api(
  { method: "POST", path: "/coach-registration/complete", expose: true },
  async (req: CompleteRegistrationRequest): Promise<{ success: boolean }> => {
    const amount = req.subscriptionPlan === "monthly" ? 400 : 3500;

    await db.exec`
      INSERT INTO coach_registrations (
        name,
        surname,
        date_of_birth,
        email,
        phone,
        club_description,
        sport,
        training_location,
        training_start_time,
        training_end_time,
        subscription_plan,
        subscription_amount,
        status
      ) VALUES (
        ${req.name},
        ${req.surname},
        ${req.dateOfBirth},
        ${req.email},
        ${req.phone},
        ${req.clubDescription},
        ${req.sport},
        ${req.trainingLocation},
        ${req.trainingStartTime},
        ${req.trainingEndTime},
        ${req.subscriptionPlan},
        ${amount},
        'pending_payment'
      )
    `;

    await sendWelcomeEmail(req.email, req.name);

    return { success: true };
  }
);

async function sendWelcomeEmail(email: string, name: string): Promise<void> {
  const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${sendgridApiKey()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personalizations: [{
        to: [{ email }],
        subject: "Welcome to SportConnect - Coach Access Granted!",
      }],
      from: { email: "noreply@sportconnect.com", name: "SportConnect" },
      content: [{
        type: "text/html",
        value: `
          <h2>Welcome to SportConnect, ${name}!</h2>
          <p>Congratulations! Your coach registration has been completed successfully.</p>
          <p>You now have full access to the coach platform where you can:</p>
          <ul>
            <li>Manage your profile and availability</li>
            <li>Connect with athletes looking for coaching</li>
            <li>Schedule training sessions</li>
            <li>Track your bookings and earnings</li>
          </ul>
          <p>Log in to your account to get started!</p>
          <p>If you have any questions, feel free to reach out to our support team.</p>
          <p>Best regards,<br/>The SportConnect Team</p>
        `,
      }],
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to send welcome email: ${response.statusText}`);
  }
}
