"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    FileText,
    LogOut,
    ChevronRight
} from "lucide-react";
import { signOut } from "next-auth/react";

const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Clients", href: "/clients", icon: Users },
    { name: "Invoices", href: "/invoices", icon: FileText },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <>
            <div className="sidebar-brand">
                <div className="brand-icon">N</div>
                <div className="brand-text">
                    <h2>Neumog</h2>
                    <p>Financial Suite</p>
                </div>
            </div>

            <nav className="nav-menu">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href || (item.href === "/clients" && pathname.startsWith("/clients/"));

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`nav-item ${isActive ? 'active' : ''}`}
                        >
                            <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto">
                <button
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="nav-item w-full bg-transparent border-none cursor-pointer hover:bg-rose-500/10 hover:text-rose-500"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </>
    );
}
