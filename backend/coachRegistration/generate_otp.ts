import { api } from "encore.dev/api";
import { secret } from "encore.dev/config";

const twilioAccountSid = secret("TwilioAccountSid");
const twilioAuthToken = secret("TwilioAuthToken");
const twilioPhoneNumber = secret("TwilioPhoneNumber");
const sendgridApiKey = secret("SendgridApiKey");

interface GenerateOtpRequest {
  email: string;
  phone: string;
}

interface GenerateOtpResponse {
  otpCode: string;
}

export const generateOtp = api(
  { method: "POST", path: "/coach-registration/generate-otp", expose: true },
  async (req: GenerateOtpRequest): Promise<GenerateOtpResponse> => {
    const otpCode = Math.floor(10000 + Math.random() * 90000).toString();

    await sendOtpEmail(req.email, otpCode);
    await sendOtpSms(req.phone, otpCode);

    return { otpCode };
  }
);

async function sendOtpEmail(email: string, otpCode: string): Promise<void> {
  const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${sendgridApiKey()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personalizations: [{
        to: [{ email }],
        subject: "Your Coach Registration Verification Code",
      }],
      from: { email: "noreply@sportconnect.com", name: "SportConnect" },
      content: [{
        type: "text/html",
        value: `
          <h2>Coach Registration Verification</h2>
          <p>Your verification code is: <strong style="font-size: 24px;">${otpCode}</strong></p>
          <p>This code will expire in 10 minutes.</p>
          <p>If you didn't request this code, please ignore this email.</p>
        `,
      }],
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to send OTP email: ${response.statusText}`);
  }
}

async function sendOtpSms(phone: string, otpCode: string): Promise<void> {
  const response = await fetch(
    `https://api.twilio.com/2010-04-01/Accounts/${twilioAccountSid()}/Messages.json`,
    {
      method: "POST",
      headers: {
        "Authorization": `Basic ${Buffer.from(`${twilioAccountSid()}:${twilioAuthToken()}`).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        To: phone,
        From: twilioPhoneNumber(),
        Body: `Your SportConnect coach verification code is: ${otpCode}`,
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to send OTP SMS: ${response.statusText}`);
  }
}
