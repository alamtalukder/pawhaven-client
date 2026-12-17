import Link from "next/link";
import {
    PawPrint,
    LayoutDashboard,
    ClipboardList,
    PlusCircle,
    Heart,
    Home,
} from "lucide-react";

const menuItems = [
    {
        name: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "My Requests",
        href: "/dashboard/my-requests",
        icon: ClipboardList,
    },
    {
        name: "Add Pet",
        href: "/dashboard/add-pet",
        icon: PlusCircle,
    },
    {
        name: "My Listings",
        href: "/dashboard/my-listings",
        icon: Heart,
    },
];

export default function DashboardSidebar() {
    return (
        <aside className="w-full shrink-0 bg-[#183B56] text-white md:min-h-screen md:w-64">
            <div className="border-b border-white/10 p-6">
                <Link href="/" className="flex items-center gap-2">
                    <PawPrint size={30} className="text-[#F68B1F]" />
                    <span className="text-2xl font-bold">
                        Paw<span className="text-[#F68B1F]">Haven</span>
                    </span>
                </Link>
                <p className="mt-2 text-xs text-gray-300">User Dashboard</p>
            </div>

            <nav className="flex gap-2 overflow-x-auto p-4 md:flex-col">
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-200 transition hover:bg-[#F68B1F] hover:text-white"
                        >
                            <Icon size={19} />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            <div className="hidden border-t border-white/10 p-4 md:block">
                <Link
                    href="/"
                    className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-white/10 hover:text-white"
                >
                    <Home size={19} />
                    Back to Website
                </Link>
            </div>
        </aside>
    );
}
