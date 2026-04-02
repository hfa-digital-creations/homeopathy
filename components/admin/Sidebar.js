/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */

import {
  LayoutDashboard,
  Calendar,
  FileText,
  Settings,
  GalleryThumbnails,
  LogOut
} from "lucide-react";

import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function Sidebar() {

  const router = useRouter();
  const [user, setUser] = useState(null);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  /* ---------------- ACTIVE MENU ---------------- */

  const isActive = (path) => router.pathname === path;

  const navClass = (path) =>
    `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
      isActive(path)
        ? "bg-white/20 font-semibold"
        : "hover:bg-white/10"
    }`;

  /* ---------------- LOGOUT FUNCTION ---------------- */

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.clear(); // remove all localStorage
    }
    router.push("/admin"); // redirect to login
  };

  /* ---------------- FETCH USER ---------------- */

  useEffect(() => {

    const fetchUser = async () => {

      try {

        const res = await fetch("/api/admin/adminuser", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (data?.users?.length) {
          setUser(data.users[0]);
        }

      } catch (error) {
        console.error("Failed to load user:", error);
      }

    };

    if (token) {
      fetchUser();
    }

  }, [token]);

  return (

    <div className="flex h-screen w-64 flex-col justify-between bg-[#2f6f4f] text-white">

      {/* TOP SECTION */}

      <div>

        {/* LOGO */}

        <div className="w-full bg-white">
          <img src="/images/HorizontalBorder.png" />
        </div>

        {/* NAVIGATION */}

        <nav className="space-y-2 px-4 py-6">

          <Link href="/admin/dashboard" className={navClass("/admin/dashboard")}>
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          <Link href="/admin/appointments" className={navClass("/admin/appointments")}>
            <Calendar size={18} />
            Appointments
          </Link>

          <Link href="/admin/blogs" className={navClass("/admin/blogs")}>
            <FileText size={18} />
            Blog Posts
          </Link>

          <Link href="/admin/gallery" className={navClass("/admin/gallery")}>
            <GalleryThumbnails size={18} />
            Gallery
          </Link>

          <Link href="/admin/settings" className={navClass("/admin/settings")}>
            <Settings size={18} />
            Settings
          </Link>

          {/* LOGOUT */}

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 transition hover:bg-red-500/20"
          >
            <LogOut size={18} />
            Logout
          </button>

        </nav>

      </div>

      {/* USER PROFILE */}

      <div className="m-4 flex items-center gap-3 rounded-lg bg-white/10 p-4">

        <img
          src={user?.avatar || "https://i.pravatar.cc/40"}
          className="h-10 w-10 rounded-full object-cover"
        />

        <div>
          <p className="text-sm font-semibold">
            {user?.fullName || "Admin"}
          </p>

          <p className="text-xs opacity-80">
            Admin
          </p>
        </div>

      </div>

    </div>

  );
}