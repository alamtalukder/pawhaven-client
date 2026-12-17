"use client";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  Avatar,
  Dropdown,
  Label,
} from "@heroui/react";

import {
  ArrowUpRightFromSquare,
  LayoutDashboard,
  ClipboardList,
  Heart,
  UserRound,
} from "lucide-react";

import { GiEarbuds } from "react-icons/gi";

const UserDropdown = () => {
  const router = useRouter();

  // Get logged-in user information
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  const handleLogout = async () => {
    try {
      await authClient.signOut();
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (isPending) {
    return (
      <div className="h-10 w-10 animate-pulse rounded-full bg-gray-200" />
    );
  }

  // If user is not logged in
  if (!user) return null;

  return (
    <div>
      <Dropdown>
        {/* Avatar Trigger */}
        <Dropdown.Trigger className="cursor-pointer rounded-full">
          <Avatar>
            <Avatar.Image
              alt={user.name || ""}
              src={user.image || ""}
            />
            <Avatar.Fallback delayMs={600}>
              {user.name?.charAt(0)?.toUpperCase() || "U"}
            </Avatar.Fallback>
          </Avatar>
        </Dropdown.Trigger>

        <Dropdown.Popover>
          {/* User Information */}
          <div className="px-3 pt-3 pb-2">
            <div className="flex items-center gap-3">
              <Avatar size="md">
                <Avatar.Image
                  alt={user.name || ""}
                  src={user.image || ""}
                />

                <Avatar.Fallback delayMs={600}>
                  {user.name?.charAt(0)?.toUpperCase() || "U"}
                </Avatar.Fallback>
              </Avatar>

              <div className="flex min-w-0 flex-col gap-1">
                <p className="truncate text-sm font-semibold">
                  {user.name || "User"}
                </p>

                <p className="truncate text-xs text-gray-500">
                  {user.email}
                </p>
              </div>
            </div>
          </div>

          <Dropdown.Menu>
            <Dropdown.Item
              id="dashboard"
              textValue="Dashboard"
              onClick={() => router.push("/dashboard")}
            >
              <LayoutDashboard size={16} />
              <Label>Dashboard</Label>
            </Dropdown.Item>

            <Dropdown.Item
              id="profile"
              textValue="Profile"
              onClick={() => router.push("/dashboard/profile")}
            >
              <UserRound size={16} />
              <Label>My Profile</Label>
            </Dropdown.Item>

            <Dropdown.Item
              id="requests"
              textValue="My Requests"
              onClick={() => router.push("/dashboard/my-requests")}
            >
              <ClipboardList size={16} />
              <Label>My Requests</Label>
            </Dropdown.Item>

            <Dropdown.Item
              id="listings"
              textValue="My Listings"
              onClick={() => router.push("/dashboard/my-listings")}
            >
              <Heart size={16} />
              <Label>My Listings</Label>
            </Dropdown.Item>

            <Dropdown.Item
              id="settings"
              textValue="Settings"
              onClick={() => router.push("/dashboard/settings")}
            >
              <GiEarbuds className="size-4" />
              <Label>Settings</Label>
            </Dropdown.Item>

            <Dropdown.Item
              id="logout"
              textValue="Logout"
              variant="danger"
              onClick={handleLogout}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <Label>Log Out</Label>
                <ArrowUpRightFromSquare className="size-4 text-danger" />
              </div>
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown.Popover>
      </Dropdown>
    </div>
  );
};

export default UserDropdown;