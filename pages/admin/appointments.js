import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import AdminLayout from "@/components/admin/AdminLayout";
import {
    getPatients,
    updatePatientStatus,
    deletePatient,
} from "@/services/patientService";
import { Eye, Trash, X, Download } from "lucide-react";

export default function Appointments() {

    const [patients, setPatients] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [reload, setReload] = useState(false);
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {
        const loadPatients = async () => {
            try {
                const data = await getPatients(page, search, status);
                setPatients(data?.data || []);
                setTotalPages(data?.pagination?.totalPages || 1);
            } catch (err) {
                console.error(err);
            }
        };
        loadPatients();
    }, [page, search, status, reload]);

    const updateStatus = async (id, newStatus) => {
        await updatePatientStatus(id, newStatus);
        setReload((prev) => !prev);
    };

    const confirmDelete = async () => {
        await deletePatient(deleteId);
        setDeleteId(null);
        setReload((prev) => !prev);
    };

    const exportToExcel = () => {
        const rows = patients.map((p) => ({
            Name: p.name,
            Phone: p.phoneNumber,
            Age: p.age,
            Gender: p.gender,
            Address: p.address,
            "Health Problem": p.healthProblem,
            "Preferred Date": new Date(p.preferredDate).toLocaleDateString(),
            Status: p.status,
        }));

        const ws = XLSX.utils.json_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Appointments");
        XLSX.writeFile(wb, "appointments.xlsx");
    };

    const exportSinglePatient = (patient) => {
        const ws = XLSX.utils.json_to_sheet([{
            Name: patient.name,
            Phone: patient.phoneNumber,
            Age: patient.age,
            Gender: patient.gender,
            Address: patient.address,
            "Health Problem": patient.healthProblem,
            "Preferred Date": new Date(patient.preferredDate).toLocaleDateString(),
            Status: patient.status,
        }]);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Patient");
        XLSX.writeFile(wb, `${patient.name}_details.xlsx`);
    };

    return (
        <AdminLayout>
            <div className="space-y-6">

                {/* Header */}
                <div className="flex items-start justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Appointment Management</h1>
                        <p className="text-gray-500">
                            Manage and track patient appointments efficiently
                        </p>
                    </div>
                    <button
                        onClick={exportToExcel}
                        className="flex items-center gap-2 rounded bg-green-700 px-4 py-2 text-sm text-white hover:bg-green-800"
                    >
                        <Download size={16} />
                        Export to Excel
                    </button>
                </div>

                {/* Filters */}
                <div className="flex flex-col gap-4 md:flex-row">
                    <input
                        placeholder="Search patient..."
                        className="w-full rounded border p-2 md:w-80"
                        value={search}
                        onChange={(e) => {
                            setPage(1);
                            setSearch(e.target.value);
                        }}
                    />
                    <select
                        className="rounded border p-2"
                        value={status}
                        onChange={(e) => {
                            setPage(1);
                            setStatus(e.target.value);
                        }}
                    >
                        <option value="">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>
                </div>

                {/* Table */}
                <div className="overflow-x-auto rounded-xl border bg-white">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-3 text-left">Patient</th>
                                <th className="p-3 text-left">Phone</th>
                                <th className="p-3 text-left">Date</th>
                                <th className="p-3 text-left">Status</th>
                                <th className="p-3 text-left">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients.map((p) => (
                                <tr key={p._id} className="border-t">
                                    <td className="p-3">{p.name}</td>
                                    <td className="p-3">{p.phoneNumber}</td>
                                    <td className="p-3">
                                        {new Date(p.preferredDate).toLocaleDateString()}
                                    </td>
                                    <td className="p-3">
                                        <span
                                            className={`rounded px-3 py-1 text-xs
                                                ${p.status === "Confirmed" && "bg-green-100 text-green-700"}
                                                ${p.status === "Pending" && "bg-yellow-100 text-yellow-700"}
                                                ${p.status === "Cancelled" && "bg-red-100 text-red-700"}
                                                ${p.status === "Completed" && "bg-blue-100 text-blue-700"}
                                            `}
                                        >
                                            {p.status}
                                        </span>
                                    </td>
                                    <td className="flex gap-2 p-3">
                                        <button
                                            onClick={() => setSelectedPatient(p)}
                                            className="rounded border p-2 hover:bg-gray-50"
                                        >
                                            <Eye size={16} />
                                        </button>
                                        <button
                                            onClick={() => setDeleteId(p._id)}
                                            className="rounded border p-2 text-red-600 hover:bg-red-50"
                                        >
                                            <Trash size={16} />
                                        </button>
                                        <select
                                            value={p.status}
                                            onChange={(e) => updateStatus(p._id, e.target.value)}
                                            className="rounded border p-1"
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Confirmed">Confirmed</option>
                                            <option value="Completed">Completed</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex flex-wrap gap-2">
                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setPage(i + 1)}
                            className={`rounded border px-3 py-1
                                ${page === i + 1 ? "bg-green-700 text-white" : ""}
                            `}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>

                {/* Patient Detail Popup */}
                {selectedPatient && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                        <div className="w-full max-w-4xl rounded-xl bg-white shadow-xl">

                            {/* Popup Header */}
                            <div className="flex items-center justify-between border-b p-5">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 font-semibold text-orange-600">
                                        {selectedPatient.name?.charAt(0)}
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-semibold">
                                            Patient Details: {selectedPatient.name}
                                        </h2>
                                        <p className="text-sm text-gray-500">
                                            ID: {selectedPatient._id?.slice(-6)}
                                        </p>
                                    </div>
                                    <span
                                        className={`ml-3 rounded-full px-3 py-1 text-xs font-medium
                                            ${selectedPatient.status === "Confirmed" && "bg-green-100 text-green-700"}
                                            ${selectedPatient.status === "Pending" && "bg-yellow-100 text-yellow-700"}
                                            ${selectedPatient.status === "Cancelled" && "bg-red-100 text-red-700"}
                                            ${selectedPatient.status === "Completed" && "bg-blue-100 text-blue-700"}
                                        `}
                                    >
                                        {selectedPatient.status}
                                    </span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => exportSinglePatient(selectedPatient)}
                                        className="flex items-center gap-2 rounded bg-green-700 px-3 py-2 text-sm text-white hover:bg-green-800"
                                    >
                                        <Download size={15} />
                                        Export
                                    </button>
                                    <button
                                        onClick={() => setSelectedPatient(null)}
                                        className="text-gray-500 hover:text-gray-700"
                                    >
                                        <X size={22} />
                                    </button>
                                </div>
                            </div>

                            {/* Popup Content */}
                            <div className="grid gap-6 p-6 md:grid-cols-2">
                                <div>
                                    <h3 className="mb-4 font-semibold text-gray-700">
                                        Patient Information
                                    </h3>
                                    <div className="space-y-2 text-sm">
                                        <p><b>Age:</b> {selectedPatient.age}</p>
                                        <p><b>Gender:</b> {selectedPatient.gender}</p>
                                        <p><b>Phone:</b> {selectedPatient.phoneNumber}</p>
                                        <p><b>Address:</b> {selectedPatient.address}</p>
                                    </div>
                                </div>
                                <div className="rounded-lg border p-4">
                                    <h3 className="mb-4 font-semibold text-gray-700">
                                        Appointment Details
                                    </h3>
                                    <p><b>Date:</b> {new Date(selectedPatient.preferredDate).toLocaleDateString()}</p>
                                    <p><b>Problem:</b> {selectedPatient.healthProblem}</p>
                                </div>
                            </div>

                        </div>
                    </div>
                )}

                {/* Delete Confirmation Popup */}
                {deleteId && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                        <div className="w-full max-w-sm rounded-lg bg-white p-6 text-center">
                            <h2 className="mb-4 text-lg font-semibold">
                                Delete Appointment
                            </h2>
                            <p className="mb-6 text-sm text-gray-500">
                                Are you sure you want to delete this appointment?
                            </p>
                            <div className="flex justify-center gap-3">
                                <button
                                    onClick={() => setDeleteId(null)}
                                    className="rounded border px-4 py-2"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmDelete}
                                    className="rounded bg-red-600 px-4 py-2 text-white"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </AdminLayout>
    );
}

