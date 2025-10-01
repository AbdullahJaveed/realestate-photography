// import { google } from "googleapis";
// import { NextRequest, NextResponse } from "next/server";
// import { auth } from "@/lib/google-auth";

// function addOneHour(time: string) {
//     const [hh, mm] = time.split(":").map(Number);
//     return `${String(hh + 1).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
// }

// export async function POST(req: NextRequest) {
//     try {
//         const { date, time } = await req.json();

//         if (!date || !time) {
//             return NextResponse.json({ error: "Missing date or time" }, { status: 400 });
//         }

//         const calendar = google.calendar({ version: "v3", auth });

//         const start = `${date}T${time}:00+05:00`;
//         const end = `${date}T${addOneHour(time)}:00+05:00`;

//         // Check for existing booking
//         const existing = await calendar.events.list({
//             calendarId: process.env.GOOGLE_CALENDAR_ID!,
//             timeMin: start,
//             timeMax: end,
//             singleEvents: true,
//             orderBy: "startTime",
//         });

//         if ((existing.data.items || []).length > 0) {
//             return NextResponse.json({ success: false, message: "Slot already booked." }, { status: 409 });
//         }

//         await calendar.events.insert({
//             calendarId: process.env.GOOGLE_CALENDAR_ID!,
//             requestBody: {
//                 summary: "New Appointment",
//                 start: { dateTime: start, timeZone: "Asia/Karachi" },
//                 end: { dateTime: end, timeZone: "Asia/Karachi" },
//             },
//         });

//         return NextResponse.json({ success: true });
//     } catch (err) {
//         console.error("Booking error:", err);
//         return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
//     }
// }
