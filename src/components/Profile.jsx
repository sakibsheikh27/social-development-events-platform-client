
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useSession, signOut, isPending } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import {
  User,
  PlusCircle,
  CalendarDays,
  Users,
  LogOut,
  ChevronDown,
} from "lucide-react";

const NavbarProfile = () => {
  const { data: session, isPending } = useSession();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut();
      setDropdownOpen(false);
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Loading state
  if (isPending) {
    return (
      <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse" />
    );
  }

  // If user is not logged in
  if (!session) {
    return (
      <Link
        href="/login"
        className="px-5 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition"
      >
        Login
      </Link>
    );
  }

  return (
    <div className="relative">
      {/* Profile Button */}
      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="flex items-center gap-2"
        aria-label="Open profile menu"
        aria-expanded={dropdownOpen}
      >
        {session.user.image ? (
          <Image
            src={session.user.image}
            alt="Profile"
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
            <User className="text-emerald-600" size={22} />
          </div>
        )}

        <ChevronDown
          size={16}
          className={`text-gray-600 transition-transform ${
            dropdownOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {dropdownOpen && (
        <>
          {/* Outside click layer */}
          <button
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setDropdownOpen(false)}
            aria-label="Close dropdown"
          />

          <div className="absolute right-0 top-full mt-3 z-50 w-60 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl">
            {/* User Info */}
            <div className="border-b px-4 py-3">
              <p className="font-semibold text-gray-800">
                {session.user.name}
              </p>
              <p className="truncate text-xs text-gray-500">
                {session.user.email}
              </p>
            </div>

            {/* Create Event */}
            <Link
              href="/create-event"
              onClick={() => setDropdownOpen(false)}
              className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition"
            >
              <PlusCircle size={18} />
              Create Event
            </Link>

            {/* Manage Events */}
            <Link
              href="/manage-events"
              onClick={() => setDropdownOpen(false)}
              className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition"
            >
              <CalendarDays size={18} />
              Manage Events
            </Link>

            {/* Joined Events */}
            <Link
              href="/joined-events"
              onClick={() => setDropdownOpen(false)}
              className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition"
            >
              <Users size={18} />
              Joined Events
            </Link>

            {/* Logout */}
            <div className="border-t py-2">
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 px-4 py-3 text-left text-red-500 hover:bg-red-50 transition"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NavbarProfile;
