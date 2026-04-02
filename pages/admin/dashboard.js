import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import AdminLayout from "@/components/admin/AdminLayout";
import Header from "@/components/admin/Header";
import { Calendar, FileText, List, X, Phone, MapPin, Clock, User, Activity } from "lucide-react";
import { getDashboardStats } from "@/services/Dashboardservice ";

/* ─────────────────────────────────────────────────────────────
   Appointment Detail Modal  (outside Dashboard)
───────────────────────────────────────────────────────────── */
function AppointmentModal({ appt, onClose, colorClass }) {
  if (!appt) return null;

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "long", day: "numeric", year: "numeric",
    });
  };

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed": return "bg-green-100 text-green-700";
      case "pending":   return "bg-orange-100 text-orange-600";
      case "cancelled": return "bg-red-100 text-red-600";
      default:          return "bg-gray-100 text-gray-600";
    }
  };

  const initials = appt.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="font-semibold text-gray-800">Appointment Details</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={18} />
          </button>
        </div>

        {/* Patient Hero */}
        <div className="flex items-center gap-4 border-b bg-gray-50 px-6 py-4">
          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold ${colorClass}`}>
            {initials}
          </div>
          <div>
            <p className="font-semibold text-gray-800">{appt.name}</p>
            <span className={`mt-0.5 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${getStatusStyle(appt.status)}`}>
              {appt.status ?? "Pending"}
            </span>
          </div>
        </div>

        {/* Details Grid */}
        <div className="space-y-3 px-6 py-5">

          <div className="flex items-start gap-3">
            <Phone size={15} className="mt-0.5 shrink-0 text-gray-400" />
            <div>
              <p className="text-xs text-gray-400">Phone</p>
              <p className="text-sm font-medium text-gray-700">{appt.phoneNumber ?? "—"}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Calendar size={15} className="mt-0.5 shrink-0 text-gray-400" />
            <div>
              <p className="text-xs text-gray-400">Preferred Date</p>
              <p className="text-sm font-medium text-gray-700">{formatDate(appt.preferredDate)}</p>
            </div>
          </div>

          {appt.preferredTime && (
            <div className="flex items-start gap-3">
              <Clock size={15} className="mt-0.5 shrink-0 text-gray-400" />
              <div>
                <p className="text-xs text-gray-400">Preferred Time</p>
                <p className="text-sm font-medium text-gray-700">{appt.preferredTime}</p>
              </div>
            </div>
          )}

          {appt.healthProblem && (
            <div className="flex items-start gap-3">
              <Activity size={15} className="mt-0.5 shrink-0 text-gray-400" />
              <div>
                <p className="text-xs text-gray-400">Health Problem</p>
                <p className="text-sm font-medium text-gray-700">{appt.healthProblem}</p>
              </div>
            </div>
          )}

          {appt.address && (
            <div className="flex items-start gap-3">
              <MapPin size={15} className="mt-0.5 shrink-0 text-gray-400" />
              <div>
                <p className="text-xs text-gray-400">Address</p>
                <p className="text-sm font-medium text-gray-700">{appt.address}</p>
              </div>
            </div>
          )}

          {appt.message && (
            <div className="flex items-start gap-3">
              <User size={15} className="mt-0.5 shrink-0 text-gray-400" />
              <div>
                <p className="text-xs text-gray-400">Message</p>
                <p className="text-sm font-medium text-gray-700">{appt.message}</p>
              </div>
            </div>
          )}

        </div>

        <div className="border-t px-6 py-4 text-right">
          <button
            onClick={onClose}
            className="rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-600 hover:bg-gray-200"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Relative time helper  e.g. "2 days ago", "just now"
───────────────────────────────────────────────────────────── */
function timeAgo(dateStr) {
  if (!dateStr) return "—";
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days  = Math.floor(diff / 86400000);
  if (mins < 1)   return "just now";
  if (mins < 60)  return `${mins} min ago`;
  if (hours < 24) return `${hours} hr ago`;
  if (days === 1) return "yesterday";
  return `${days} days ago`;
}

/* ─────────────────────────────────────────────────────────────
   Main Dashboard
───────────────────────────────────────────────────────────── */
export default function Dashboard() {
  const router = useRouter();
  const [stats, setStats]             = useState({ totalAppointments: 0, totalBlogs: 0 });
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [search, setSearch]           = useState("");
  const [selected, setSelected]       = useState(null); // for modal

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { totalAppointments, totalBlogs, recentAppointments } = await getDashboardStats();
        setStats({ totalAppointments, totalBlogs });
        setAppointments(recentAppointments);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredAppointments = appointments.filter((appt) =>
    appt.name?.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed": return "bg-green-100 text-green-700";
      case "pending":   return "bg-orange-100 text-orange-600";
      case "cancelled": return "bg-red-100 text-red-600";
      default:          return "bg-gray-100 text-gray-600";
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short", day: "numeric", year: "numeric",
    });
  };

  const avatarColors = [
    "bg-purple-200 text-purple-700",
    "bg-pink-200 text-pink-700",
    "bg-blue-200 text-blue-700",
    "bg-green-200 text-green-700",
    "bg-yellow-200 text-yellow-700",
  ];

  return (
    <AdminLayout>

      {/* ── Header ── */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Header />
        <button
          onClick={() => router.push("/admin/appointments")}
          className="flex w-fit items-center gap-2 rounded-lg bg-green-700 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-green-800"
        >
          <List size={15} />
          View Appointment
        </button>
      </div>

      {/* ── Stats Cards ── */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="mb-3 h-1 w-full rounded-full bg-green-500" />
          <div className="flex items-start justify-between">
            <div className="rounded-lg bg-green-50 p-3">
              <Calendar className="text-green-600" size={22} />
            </div>
            <span className="text-sm font-medium text-green-600">+12%</span>
          </div>
          <p className="mt-4 text-sm text-gray-500">Total Appointments</p>
          <h2 className="text-3xl font-bold text-gray-900">
            {loading ? (
              <span className="inline-block h-8 w-20 animate-pulse rounded bg-gray-200" />
            ) : (
              stats.totalAppointments.toLocaleString()
            )}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="mb-3 h-1 w-full rounded-full bg-blue-400" />
          <div className="flex items-start justify-between">
            <div className="rounded-lg bg-blue-50 p-3">
              <FileText className="text-blue-600" size={22} />
            </div>
            <span className="text-sm font-medium text-green-600">+3%</span>
          </div>
          <p className="mt-4 text-sm text-gray-500">Total Blog Posts</p>
          <h2 className="text-3xl font-bold text-gray-900">
            {loading ? (
              <span className="inline-block h-8 w-16 animate-pulse rounded bg-gray-200" />
            ) : (
              stats.totalBlogs.toLocaleString()
            )}
          </h2>
        </div>

      </div>

      {/* ── Recent Appointments ── */}
      <div className="rounded-xl border bg-white shadow-sm">

        {/* Section Header */}
        <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-gray-800">Recent Appointments</h2>
            <p className="text-xs text-gray-400">Manage and track latest patient visits</p>
          </div>
          <div className="flex w-full items-center gap-2 rounded-lg border bg-gray-50 px-3 py-2 sm:w-auto">
            <svg className="h-4 w-4 shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search patient..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>

        {/* ── MOBILE cards ── */}
        <div className="divide-y sm:hidden">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex animate-pulse items-center gap-3 p-4">
                <div className="h-9 w-9 shrink-0 rounded-full bg-gray-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-2/3 rounded bg-gray-200" />
                  <div className="h-3 w-1/2 rounded bg-gray-200" />
                </div>
              </div>
            ))
          ) : filteredAppointments.length === 0 ? (
            <p className="p-8 text-center text-sm text-gray-400">No appointments found.</p>
          ) : (
            filteredAppointments.map((appt, idx) => {
              const initials = appt.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
              const color = avatarColors[idx % avatarColors.length];
              return (
                <div key={appt._id ?? idx} className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${color}`}>
                      {initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-gray-800">{appt.name}</p>
                      <p className="text-xs text-gray-400">
                        {formatDate(appt.preferredDate)}
                        {appt.preferredTime ? ` · ${appt.preferredTime}` : ""}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        {appt.phone && (
                          <span className="flex items-center gap-1 text-xs text-gray-500">
                            <Phone size={11} /> {appt.phone}
                          </span>
                        )}
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${getStatusStyle(appt.status)}`}>
                          {appt.status ?? "Pending"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-gray-400">{timeAgo(appt.createdAt)}</p>
                    </div>
                    <button
                      onClick={() => setSelected({ appt, color })}
                      className="shrink-0 text-xs font-medium text-green-700 hover:underline"
                    >
                      View
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* ── DESKTOP table ── */}
        <div className="hidden overflow-x-auto sm:block">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-500">
              <tr>
                <th className="p-4 text-left">Patient Name</th>
                <th className="p-4 text-left">Phone</th>
                <th className="p-4 text-left">Date & Time</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Received</th>
                <th className="p-4 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-t">
                    {Array.from({ length: 6 }).map((_, j) => (
                      <td key={j} className="p-4">
                        <span className="inline-block h-4 w-24 animate-pulse rounded bg-gray-200" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : filteredAppointments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-400">
                    No appointments found.
                  </td>
                </tr>
              ) : (
                filteredAppointments.map((appt, idx) => {
                  const initials = appt.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
                  const color = avatarColors[idx % avatarColors.length];
                  return (
                    <tr key={appt._id ?? idx} className="border-t hover:bg-gray-50">

                      {/* Patient */}
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${color}`}>
                            {initials}
                          </div>
                          <span className="font-medium text-gray-800">{appt.name}</span>
                        </div>
                      </td>

                      {/* Phone */}
                      <td className="p-4">
                        <span className="text-gray-700">{appt.phoneNumber ?? "—"}</span>
                      </td>

                      {/* Date & Time */}
                      <td className="p-4">
                        <span className="block text-gray-800">{formatDate(appt.preferredDate)}</span>
                        {appt.preferredTime && (
                          <span className="block text-xs text-gray-400">{appt.preferredTime}</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="p-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(appt.status)}`}>
                          {appt.status ?? "Pending"}
                        </span>
                      </td>

                      {/* Received (time ago) */}
                      <td className="p-4">
                        <span className="text-xs text-gray-400">{timeAgo(appt.createdAt)}</span>
                      </td>

                      {/* Action */}
                      <td className="p-4">
                        <button
                          onClick={() => setSelected({ appt, color })}
                          className="font-medium text-green-700 hover:underline"
                        >
                          View
                        </button>
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

      </div>

      {/* ── Appointment Detail Modal ── */}
      {selected && (
        <AppointmentModal
          appt={selected.appt}
          colorClass={selected.color}
          onClose={() => setSelected(null)}
        />
      )}

    </AdminLayout>
  );
}