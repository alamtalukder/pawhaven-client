import { UserRound } from "lucide-react";

export default function DashboardHeader({ user }) {
    return (
        <header className="flex flex-wrap items-center justify-between gap-4 border-b bg-white px-5 py-4 md:px-8">
            <div>
                <h1 className="text-xl font-bold text-[#183B56]">
                    Dashboard
                </h1>
                <p className="text-sm text-gray-500">
                    Manage your pet adoption activities
                </p>
            </div>

            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-[#F68B1F]">
                    <UserRound size={22} />
                </div>

                <div>
                    <p className="text-sm font-semibold text-[#183B56]">
                        {user?.name || "User"}
                    </p>
                    <p className="text-xs text-gray-500">
                        {user?.email}
                    </p>
                </div>
            </div>
        </header>
    );
}
