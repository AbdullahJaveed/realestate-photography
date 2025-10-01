// import { google } from "googleapis";
// import { NextRequest, NextResponse } from "next/server";
// import { auth } from "@/lib/google-auth";

// export async function GET(req: NextRequest) {
//   const { searchParams } = new URL(req.url);
//   const date = searchParams.get("date");

//   if (!date) {
//     return NextResponse.json({ error: "Missing date" }, { status: 400 });
//   }

//   const calendar = google.calendar({ version: "v3", auth });

//   const events = await calendar.events.list({
//     calendarId: process.env.GOOGLE_CALENDAR_ID!,
//     timeMin: `${date}T00:00:00+05:00`,
//     timeMax: `${date}T23:59:59+05:00`,
//     singleEvents: true,
//     orderBy: "startTime",
//   });

//   const bookedTimes = (events.data.items || []).map(event => {
//     const start = event.start?.dateTime;
//     return start?.slice(11, 16); // HH:MM format
//   });

//   return NextResponse.json({ bookedTimes });
// }
