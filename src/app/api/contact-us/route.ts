// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    const formData = await req.formData();

    const data = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        message: formData.get('message'),
    };

    console.log('Form submitted:', data);

    // ✅ You can send to database, email, or CRM from here
    return NextResponse.redirect(new URL('/thank-you', req.url));
}
