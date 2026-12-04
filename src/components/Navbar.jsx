
"use client";

import Link from "next/link";
import { useState } from "react";
import {
    HeartHandshake,
    Menu,
    X,
    LogIn,
    LogOut,
} from "lucide-react";
import NavbarProfile from "./Profile";
import { useSession } from "@/lib/auth-client";

const Navbar = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        setIsLoggedIn(false);
    };
    const { data: sesson } = useSession();

    const authClient = <>
        {
            sesson?.user ? <>
                <NavbarProfile></NavbarProfile>
            </> : <>
                <Link
                    href="/sign-in"
                    className="flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 font-semibold text-white hover:bg-emerald-700 transition"
                >
                    <LogIn size={18} />
                    Login
                </Link>
            </>
        }
    </>

    return (
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
            <nav className="relative max-w-7xl mx-auto px-5 lg:px-8">

                <div className="flex h-20 items-center justify-between">

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="bg-emerald-600 p-2 rounded-xl">
                            <HeartHandshake className="text-white" size={27} />
                        </div>

                        <span className="text-xl md:text-2xl font-bold text-gray-900">
                            Social<span className="text-emerald-600">Connect</span>
                        </span>
                    </Link>

                    {/* Center Navigation */}
                    <div className="hidden md:block absolute left-1/2 -translate-x-1/2">
                        <Link
                            href="/upcoming-events"
                            className="font-semibold text-gray-700 hover:text-emerald-600 transition"
                        >
                            Upcoming Events
                        </Link>
                    </div>

                    {/* Desktop Login / Logout */}
                    <div className="hidden md:flex items-center gap-3">


                        {authClient}

                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden text-gray-800"
                        aria-label="Toggle navigation menu"
                    >
                        {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
                    </button>

                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden border-t border-gray-100 py-5 space-y-4">

                        <Link
                            href="/upcoming-events"
                            onClick={() => setIsMenuOpen(false)}
                            className="block font-medium text-gray-700 hover:text-emerald-600"
                        >
                            Upcoming Events
                        </Link>

                        {isLoggedIn ? (
                            <button
                                onClick={() => {
                                    handleLogout();
                                    setIsMenuOpen(false);
                                }}
                                className="flex items-center gap-2 font-semibold text-red-600"
                            >
                                <LogOut size={18} />
                                Logout
                            </button>
                        ) : (
                            <Link
                                href="/login"
                                onClick={() => setIsMenuOpen(false)}
                                className="flex items-center gap-2 font-semibold text-emerald-600"
                            >
                                <LogIn size={18} />
                                Login
                            </Link>
                        )}

                    </div>
                )}

            </nav>
        </header>
    );
};

export default Navbar;
