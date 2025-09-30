import { google } from "googleapis";

const auth = new google.auth.GoogleAuth({
  credentials: JSON?.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY as string),
  scopes: ["https://www.googleapis.com/auth/calendar"],
});
console.log("GOOGLE_SERVICE_ACCOUNT_KEY:", process.env.GOOGLE_SERVICE_ACCOUNT_KEY?.slice(0, 50));

export { auth };
