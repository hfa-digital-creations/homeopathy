import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  X,
  AlertTriangle,
} from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import Link from "next/link";

export default function BlogManagement() {

  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchBlogs();
  }, [page, search]);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/blogs?page=${page}&limit=${limit}&search=${search}`
      );
      const json = await res.json();
      if (json.success) {
        setBlogs(json.data);
        setTotalPages(json.pagination.totalPages);
      }
    } catch (err) {
      console.error("Failed to fetch blogs");
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    const token = localStorage.getItem("token");
    await fetch(`/api/blogs/${deleteId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setDeleteId(null);
    setDeleting(false);
    fetchBlogs();
  };

  return (
    <AdminLayout>

      {/* ── Header ── */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Blog Management</h1>
          <p className="text-sm text-gray-500">
            Manage, create, and publish health articles.
          </p>
        </div>
        <Link
          href="/admin/blogs/new"
          className="flex w-fit items-center gap-2 rounded-xl bg-[#2d6a4f] px-5 py-2.5 text-sm text-white hover:bg-[#1e4a36]"
        >
          <Plus size={18} />
          Add New Post
        </Link>
      </div>

      {/* ── Search ── */}
      <div className="mb-4">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search articles..."
            className="w-full rounded-lg border bg-gray-50 py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
          />
        </div>
      </div>

      {/* ── Loading skeleton ── */}
      {loading && (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="animate-pulse rounded-xl border bg-white p-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 shrink-0 rounded-lg bg-gray-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-3/4 rounded bg-gray-200" />
                  <div className="h-3 w-1/2 rounded bg-gray-200" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ──────────────────────────────────────────────
          MOBILE — Card list  (hidden on md+)
      ────────────────────────────────────────────── */}
      {!loading && (
        <div className="space-y-3 md:hidden">
          {blogs.length === 0 && (
            <p className="py-10 text-center text-sm text-gray-400">
              No blog posts found.
            </p>
          )}
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="rounded-xl border bg-white p-4 shadow-sm"
            >
              <div className="flex items-start gap-3">

                {/* Thumbnail */}
                <img
                  src={blog.featuredImage || "/placeholder-blog.png"}
                  className="h-14 w-14 shrink-0 rounded-lg object-cover"
                  alt={blog.title}
                />

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-gray-800">
                    {blog.title}
                  </p>
                  <p className="truncate text-xs text-gray-400">{blog.slug}</p>

                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                      {blog.category}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        blog.visibility === "Public"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      ● {blog.visibility === "Public" ? "Published" : "Draft"}
                    </span>
                  </div>

                  <div className="mt-1 flex items-center gap-2 text-xs text-gray-400">
                    <span>{blog.author}</span>
                    <span>·</span>
                    <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex shrink-0 flex-col gap-1.5">
                  <Link
                    href={`/admin/blogs/edit/${blog._id}`}
                    className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                  >
                    <Edit2 size={16} />
                  </Link>
                  <button
                    onClick={() => setDeleteId(blog._id)}
                    className="rounded-lg bg-red-50 p-2 text-red-500 hover:bg-red-100"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

      {/* ──────────────────────────────────────────────
          DESKTOP — Table  (hidden below md)
      ────────────────────────────────────────────── */}
      {!loading && (
        <div className="hidden overflow-x-auto rounded-2xl border bg-white shadow-sm md:block">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-400">
              <tr>
                <th className="px-6 py-4">Image</th>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Author</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {blogs.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-sm text-gray-400">
                    No blog posts found.
                  </td>
                </tr>
              )}
              {blogs.map((blog) => (
                <tr key={blog._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <img
                      src={blog.featuredImage || "/placeholder-blog.png"}
                      className="h-12 w-12 rounded-lg object-cover"
                      alt={blog.title}
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold">{blog.title}</div>
                    <div className="w-40 truncate text-xs text-gray-400">
                      {blog.slug}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded bg-gray-100 px-2 py-1 text-xs">
                      {blog.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{blog.author}</td>
                  <td className="px-6 py-4 text-sm">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-bold ${
                        blog.visibility === "Public"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      ● {blog.visibility === "Public" ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      <Link
                        href={`/admin/blogs/edit/${blog._id}`}
                        className="rounded p-2 text-blue-500 hover:bg-blue-50"
                      >
                        <Edit2 size={18} />
                      </Link>
                      <button
                        onClick={() => setDeleteId(blog._id)}
                        className="rounded p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Pagination ── */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="rounded border p-2 disabled:opacity-40"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="text-sm text-gray-600">
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="rounded border p-2 disabled:opacity-40"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* ── Delete Modal ── */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Delete Post</h2>
              <button
                onClick={() => !deleting && setDeleteId(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-col items-center gap-3 py-2 text-center">
              <div className="rounded-full bg-red-100 p-4">
                <AlertTriangle size={28} className="text-red-500" />
              </div>
              <p className="text-sm text-gray-500">
                Are you sure you want to delete this blog post? This action
                cannot be undone.
              </p>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                disabled={deleting}
                className="rounded-lg border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={deleting}
                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 disabled:opacity-70"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>

          </div>
        </div>
      )}

    </AdminLayout>
  );
}