/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import toast from "react-hot-toast";

export default function AdminLogin() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch("/api/admin/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                toast.success("Login successful!");

                // Save token (if your API returns token)
                if (data.token) {
                    console.log(data)
                    localStorage.setItem("user", JSON.stringify(data)); localStorage.setItem("token", data.token);
                }

                // Redirect to dashboard
                router.push("/admin/dashboard");

            } else {
                toast.error(data.message || "Invalid credentials");
            }
        } catch (error) {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Head>
                <title>Admin Login | Sai Ram Homeo Clinic</title>
            </Head>

            {/* Left Side */}
            <div className="relative hidden w-1/2 items-center justify-center overflow-hidden bg-[#d1dbca] p-12 lg:flex">
                <div className="z-10 max-w-md">
                    <img
                        src="/images/leaf-graphic.png"
                        alt="Natural Healing"
                        className="mb-8 w-[90%] drop-shadow-xl"
                    />

                    <h1 className="mb-4 text-4xl font-bold text-white">
                        Natural Healing, Professional Care.
                    </h1>

                    <p className="font-medium text-[#5c7a5c]">
                        Administering wellness with the power of homeopathy.
                    </p>
                </div>

                <div className="absolute top-20 -z-0 h-[400px] w-[400px] rounded-full bg-[#c4cea1] opacity-50"></div>
            </div>

            {/* Login Form */}
            <div className="flex w-full items-center justify-center p-6 sm:p-12 lg:w-1/2">
                <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">

                    {/* Logos */}
                    <div className="mb-8 flex items-center justify-between">
                        <img src="/images/logo.png" alt="Sai Ram Logo" className="h-11" />
                        <img src="/images/ayush-logo.png" alt="Ayush Logo" className="h-11" />
                    </div>

                    {/* Title */}
                    <div className="mb-8 text-center">
                        <h2 className="text-2xl font-bold text-gray-800">
                            Admin Login
                        </h2>
                        <p className="text-sm text-gray-500">
                            Welcome back! Please enter your details.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleLogin} className="space-y-6">

                        {/* Email */}
                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Email
                            </label>

                            <input
                                type="email"
                                required
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <div className="mb-1 flex justify-between">
                                <label className="text-sm font-medium text-gray-700">
                                    Password
                                </label>

                                {/* <button
                                    type="button"
                                    className="text-sm font-semibold text-orange-500 hover:text-orange-600"
                                >
                                    Forgot Password?
                                </button> */}
                            </div>

                            <input
                                type="password"
                                required
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        {/* Remember */}
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                id="remember"
                                className="rounded text-green-600 focus:ring-green-500"
                            />
                            <label
                                htmlFor="remember"
                                className="ml-2 text-sm text-gray-600"
                            >
                                Remember me
                            </label>
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2d6a4f] py-3 font-semibold text-white hover:bg-[#1b4332]"
                        >
                            {loading ? "Logging in..." : "Login →"}
                        </button>

                    </form>

                    {/* Footer */}
                    <p className="mt-8 text-center text-xs text-gray-400">
                        © 2026 Sai Ram Homeo Clinic. All rights reserved.
                    </p>

                </div>
            </div>
        </div>
    );
}