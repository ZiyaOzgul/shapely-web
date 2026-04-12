"use client";

import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase/firebase";

export default function Navbar() {
  const { user, loading } = useAuth();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo + wordmark */}
        <a href="/" className="flex items-center gap-2.5">
          <Image src="/logo.png" alt="Shapely" width={80} height={80} />
          <span className="text-xl font-bold text-[#191C1D] tracking-tight">
            Shapely
          </span>
        </a>

        {/* Nav links — desktop only */}
        <div className="hidden md:flex items-center gap-6">
          <a href="/#features" className="text-sm font-medium text-[#434656] hover:text-[#191C1D] transition-colors">
            Features
          </a>
          <a href="/#how-it-works" className="text-sm font-medium text-[#434656] hover:text-[#191C1D] transition-colors">
            How It Works
          </a>
          <a href="/#platforms" className="text-sm font-medium text-[#434656] hover:text-[#191C1D] transition-colors">
            Platforms
          </a>

          <div className="w-px h-4 bg-black/15" />

          <a href="/privacy" className="text-sm font-medium text-[#434656] hover:text-[#191C1D] transition-colors">
            Privacy
          </a>
          <a href="/terms" className="text-sm font-medium text-[#434656] hover:text-[#191C1D] transition-colors">
            Terms
          </a>
          <a href="/contact" className="text-sm font-medium text-[#434656] hover:text-[#191C1D] transition-colors">
            Contact
          </a>
        </div>

        {/* Auth area */}
        {!loading && (
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Link
                  href="/profile"
                  className="flex items-center gap-2 text-sm font-medium text-[#434656] hover:text-[#191C1D] transition-colors"
                >
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="avatar" className="w-7 h-7 rounded-full object-cover" />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#5865F2] to-[#571BC1] flex items-center justify-center text-white text-xs font-bold select-none">
                      {(user.displayName ?? user.email ?? "?")[0].toUpperCase()}
                    </div>
                  )}
                  <span className="hidden sm:inline">Profile</span>
                </Link>
                <button
                  onClick={() => signOut(auth)}
                  className="text-sm font-medium text-[#434656] hover:text-[#191C1D] transition-colors"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="bg-gradient-to-r from-[#5865F2] to-[#571BC1] rounded-full px-5 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
              >
                Sign in
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
