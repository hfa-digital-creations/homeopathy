import { apiRequest } from "@/utils/apiHelper";

export async function getDashboardStats() {
  const [appointmentsData, blogsData] = await Promise.all([
    apiRequest("/patients?page=1&limit=5"),
    apiRequest("/blogs"),
  ]);

  return {
    totalAppointments:
      appointmentsData?.pagination?.total ?? appointmentsData?.data?.length ?? 0,
    totalBlogs:
      blogsData?.pagination?.total ?? blogsData?.data?.length ?? 0,
    recentAppointments: appointmentsData?.data ?? [],
  };
}

export async function exportAppointmentsCSV() {
  const data = await apiRequest("/patients?page=1&limit=1000");
  const rows = data?.data ?? [];

  const csv = [
    ["Patient Name", "Doctor", "Date", "Treatment Type", "Status"],
    ...rows.map((a) => [
      a.name ?? "",
      a.doctor ?? "",
      a.preferredDate
        ? new Date(a.preferredDate).toLocaleDateString("en-US")
        : "",
      a.healthProblem ?? "",
      a.status ?? "Pending",
    ]),
  ]
    .map((row) => row.map((v) => `"${v}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "appointments_report.csv";
  link.click();
  URL.revokeObjectURL(url);
}