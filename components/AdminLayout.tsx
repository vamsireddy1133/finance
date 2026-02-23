"use client";

import Sidebar from "@/components/Sidebar";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
        }
    }, [status, router]);

    if (status === "loading") {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#020205]">
                <Loader2 className="animate-spin text-primary" size={48} />
            </div>
        );
    }

    if (!session) return null;

    return (
        <div className="app-container">
            <div className="bg-glow"></div>
            <aside className="sidebar-premium">
                <Sidebar />
            </aside>
            <main className="main-content">
                {children}
            </main>
        </div>
    );
}
