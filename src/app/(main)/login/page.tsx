import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import LoginForm from '@/components/profile/login-form';

export default function LoginPage() {
  // const cookieStore = cookies() as ReturnType<typeof cookies>;
  // const token = cookieStore.get('token')?.value;
  // console.log('token======>', token);

  // if (token) {
  //   redirect('/dashboard');
  // }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* <LoginForm /> */}
      Login
    </div>
  );
}
