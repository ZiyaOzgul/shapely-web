"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { signOut, deleteUser, reauthenticateWithCredential, EmailAuthProvider, reauthenticateWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "@/firebase/firebase";
import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [password, setPassword] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F8FA]">
        <div className="w-6 h-6 border-2 border-[#5865F2] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const isPasswordProvider = user.providerData.some((p) => p.providerId === "password");
  const isGoogleProvider = user.providerData.some((p) => p.providerId === "google.com");

  async function handleSignOut() {
    await signOut(auth);
    router.push("/");
  }

  async function handleDelete() {
    if (!user) return;
    setDeleteError("");
    setDeleting(true);
    const currentUser = user;
    try {
      if (isPasswordProvider) {
        const credential = EmailAuthProvider.credential(currentUser.email!, password);
        await reauthenticateWithCredential(currentUser, credential);
      } else if (isGoogleProvider) {
        await reauthenticateWithPopup(currentUser, new GoogleAuthProvider());
      }
      await deleteUser(currentUser);
      router.push("/");
    } catch (err: unknown) {
      setDeleteError(err instanceof Error ? err.message : "Failed to delete account.");
    } finally {
      setDeleting(false);
    }
  }

  const joinedDate = user.metadata.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <div className="min-h-screen bg-[#F8F8FA] flex flex-col">
      {/* Minimal nav */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <a href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="Shapely" width={36} height={36} />
            <span className="text-xl font-bold text-[#191C1D] tracking-tight">Shapely</span>
          </a>
          <button
            onClick={handleSignOut}
            className="text-sm font-medium text-[#6B7280] hover:text-[#191C1D] transition-colors"
          >
            Sign out
          </button>
        </div>
      </nav>

      <main className="flex-1 flex items-start justify-center px-4 py-12">
        <div className="w-full max-w-md flex flex-col gap-4">
          <h1 className="text-2xl font-bold text-[#191C1D]">Your Profile</h1>

          {/* Profile card */}
          <div className="bg-white rounded-2xl border border-black/8 shadow-sm p-6 flex items-center gap-4">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt="Avatar"
                className="w-14 h-14 rounded-full object-cover"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#5865F2] to-[#571BC1] flex items-center justify-center text-white text-xl font-bold select-none">
                {(user.displayName ?? user.email ?? "?")[0].toUpperCase()}
              </div>
            )}
            <div className="flex flex-col gap-0.5 min-w-0">
              {user.displayName && (
                <p className="font-semibold text-[#191C1D] truncate">{user.displayName}</p>
              )}
              <p className="text-sm text-[#6B7280] truncate">{user.email}</p>
              {joinedDate && (
                <p className="text-xs text-[#9CA3AF]">Joined {joinedDate}</p>
              )}
            </div>
          </div>

          {/* Account info */}
          <div className="bg-white rounded-2xl border border-black/8 shadow-sm p-6 flex flex-col gap-3">
            <h2 className="text-sm font-semibold text-[#374151]">Account details</h2>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#6B7280]">UID</span>
                <span className="text-[#191C1D] font-mono text-xs truncate max-w-[200px]">{user.uid}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Sign-in method</span>
                <span className="text-[#191C1D]">
                  {isGoogleProvider ? "Google" : "Email / Password"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Email verified</span>
                <span className={user.emailVerified ? "text-green-600" : "text-amber-500"}>
                  {user.emailVerified ? "Yes" : "No"}
                </span>
              </div>
            </div>
          </div>

          {/* Danger zone */}
          <div className="bg-white rounded-2xl border border-red-100 shadow-sm p-6 flex flex-col gap-3">
            <h2 className="text-sm font-semibold text-red-600">Danger zone</h2>
            <p className="text-sm text-[#6B7280]">
              Permanently delete your account. This action cannot be undone.
            </p>

            {!showDeleteConfirm ? (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="self-start text-sm font-semibold text-red-600 border border-red-200 rounded-full px-4 py-2 hover:bg-red-50 transition-colors"
              >
                Delete account
              </button>
            ) : (
              <div className="flex flex-col gap-3">
                {isPasswordProvider && (
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-[#374151]">
                      Confirm your password to continue
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="rounded-lg border border-black/15 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-red-300 focus:border-red-400"
                      placeholder="••••••••"
                    />
                  </div>
                )}
                {isGoogleProvider && (
                  <p className="text-xs text-[#6B7280]">
                    You&apos;ll be asked to re-authenticate with Google.
                  </p>
                )}
                {deleteError && (
                  <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                    {deleteError}
                  </p>
                )}
                <div className="flex gap-2">
                  <button
                    onClick={handleDelete}
                    disabled={deleting || (isPasswordProvider && !password)}
                    className="text-sm font-semibold text-white bg-red-500 hover:bg-red-600 rounded-full px-4 py-2 transition-colors disabled:opacity-50"
                  >
                    {deleting ? "Deleting…" : "Yes, delete my account"}
                  </button>
                  <button
                    onClick={() => { setShowDeleteConfirm(false); setPassword(""); setDeleteError(""); }}
                    className="text-sm font-medium text-[#6B7280] hover:text-[#191C1D] border border-black/15 rounded-full px-4 py-2 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
