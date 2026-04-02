import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const [user, setUser] = useState(null);
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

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

        if (data.users?.length) {
          const u = data.users[0];
          setUser(u);
          setFullName(u.fullName);
          setPhoneNumber(u.phoneNumber);
          setPreview(u.avatar);
        }
      } catch (error) {
        console.error(error);
        toast.error("Failed to load user profile");
      }
    };

    fetchUser();
  }, []);

  /* ---------------- AVATAR CHANGE ---------------- */

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAvatar(file);
    setPreview(URL.createObjectURL(file));
  };

  /* ---------------- UPDATE PROFILE ---------------- */

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("fullName", fullName);
    formData.append("phoneNumber", phoneNumber);

    if (avatar) {
      formData.append("avatar", avatar);
    }

    const loadingToast = toast.loading("Updating profile...");

    try {
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();
      toast.dismiss(loadingToast);

      if (data.success) {
        toast.success("Profile updated successfully");
      } else {
        toast.error(data.message || "Profile update failed");
      }
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error("Something went wrong");
    }
  };

  /* ---------------- CHANGE PASSWORD ---------------- */

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      return toast.error("Please fill all password fields");
    }

    if (newPassword !== confirmPassword) {
      return toast.error("Passwords do not match");
    }

    const loadingToast = toast.loading("Updating password...");

    try {
      const res = await fetch("/api/admin/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          email: user.email,
          newPassword: newPassword,
        }),
      });

      const data = await res.json();
      toast.dismiss(loadingToast);

      if (data.success) {
        toast.success("Password updated successfully");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        toast.error(data.message || "Password update failed");
      }
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error("Something went wrong");
    }
  };

  if (!user)
    return (
      <AdminLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-gray-500">Loading...</p>
        </div>
      </AdminLayout>
    );

  return (
    <AdminLayout>
      <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-8">

        {/* Page Heading */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold sm:text-3xl">Account Settings</h1>
          <p className="mt-1 text-sm text-gray-500 sm:text-base">
            Manage your profile information and system preferences.
          </p>
        </div>

        {/* PROFILE CARD */}
        <div className="rounded-xl bg-white p-5 shadow sm:p-8">
          <h2 className="mb-5 text-lg font-semibold sm:text-xl">
            Profile Information
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Avatar Row */}
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-6">
              <img
                src={preview || "/avatar.png"}
                className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-gray-200"
                alt="avatar"
              />
              <div className="w-full text-center sm:text-left">
                <label className="cursor-pointer rounded-lg border border-gray-300 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
                  Choose Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    className="hidden"
                  />
                </label>
                <p className="mt-2 text-xs text-gray-500">
                  JPG, GIF or PNG. 1MB max.
                </p>
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label className="mb-1 block text-sm font-medium">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-lg border p-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Email (disabled) */}
            <div>
              <label className="mb-1 block text-sm font-medium">
                Email Address
              </label>
              <input
                type="email"
                value={user.email}
                disabled
                className="w-full cursor-not-allowed rounded-lg border bg-gray-100 p-3 text-sm text-gray-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="mb-1 block text-sm font-medium">
                Phone Number
              </label>
              <input
                type="text"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full rounded-lg border p-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="w-full rounded-lg bg-green-600 px-6 py-3 text-sm font-medium text-white hover:bg-green-700 sm:w-auto"
              >
                Save Changes
              </button>
            </div>

          </form>
        </div>

        {/* CHANGE PASSWORD CARD */}
        <div className="mt-6 rounded-xl bg-white p-5 shadow sm:mt-8 sm:p-8">
          <h2 className="mb-5 text-lg font-semibold sm:text-xl">
            Change Password
          </h2>

          <form onSubmit={handlePasswordUpdate} className="space-y-5">

            {/* New Password */}
            <div>
              <label className="mb-1 block text-sm font-medium">
                New Password
              </label>
              <input
                type="password"
                placeholder="New password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-lg border p-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <p className="mt-1 text-xs text-gray-500">
                Minimum 8 characters with numbers and symbols.
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-1 block text-sm font-medium">
                Confirm New Password
              </label>
              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-lg border p-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="w-full rounded-lg bg-green-700 px-6 py-3 text-sm font-medium text-white hover:bg-green-800 sm:w-auto"
              >
                Update Password
              </button>
            </div>

          </form>
        </div>

      </div>
    </AdminLayout>
  );
}
