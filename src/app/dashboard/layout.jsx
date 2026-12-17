import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import Navbar from "@/components/Navbar";

export default async function DashboardLayout({ children }) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        redirect("/signin");
    }

    return (
        <div className="mx-auto max-w-7xl min-h-screen px-6 py-16 lg:px-8 bg-gray-50 md:flex">
            <DashboardSidebar />

            <div className="min-w-0 flex-1">
                <DashboardHeader user={session.user} />

                   
                <main className="p-5 md:p-8 mx-auto max-w-7xl">
                    {children}
                </main>
            </div>
        </div>
    );
}
