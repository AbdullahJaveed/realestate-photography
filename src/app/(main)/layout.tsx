// app/(main)/layout.tsx
import { Toaster } from "react-hot-toast";

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Toaster position="top-center" />
            {children}
        </>
    );
}
