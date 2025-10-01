import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import jwt from 'jsonwebtoken';
import { getBooking } from '@/api/booking';

interface PageProps {
    params: {
        slug: string;
    };
}

interface JwtPayload {
    email: string;
}

export default async function ProfilePage({ params }: PageProps) {
    const cookieStore = await cookies();
    const token = cookieStore.get('authToken')?.value;

    if (!token) {
        return redirect('/login');
    }

    let decoded: JwtPayload;
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;
    } catch (err) {
        return redirect('/login');
    }

    const expectedSlug = decoded.email.split('@')[0].trim().toLowerCase();
    const actualSlug = params.slug.trim().toLowerCase();

    if (`/profile/${actualSlug}` !== `/profile/${expectedSlug}`) {
        return redirect(`/profile/${expectedSlug}`);
    }
    const getBookingData = getBooking(decoded.email)
    console.log('getBookingData=======', getBookingData);
    
    return (
        <div className="p-6 text-black">
            {/* <h1 className="text-2xl font-semibold">Welcome, {actualSlug}</h1>
            <p>Your email: {decoded.email}</p> */}
        </div>
    );
}
