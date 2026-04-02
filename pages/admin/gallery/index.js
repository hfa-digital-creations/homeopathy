/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState, useRef } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  Plus,
  Trash,
  X,
  Image as ImageIcon,
  Pencil,
  AlertTriangle,
  Upload as UploadIcon,
  Loader2,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   Shared Modal Shell
───────────────────────────────────────────────────────────── */
function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="relative mx-5 w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Shared Form Fields
───────────────────────────────────────────────────────────── */
function FormFields({ headline, setHeadline, location, setLocation, file, preview, onFileChange, isEdit }) {
  return (
    <div className="space-y-4">

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Headline</label>
        <input
          type="text"
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
          placeholder="Enter headline"
          className="w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Location</label>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Enter location"
          className="w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          {isEdit ? (
            <>Replace Image <span className="text-gray-400">(optional)</span></>
          ) : (
            "Image"
          )}
        </label>
        <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-gray-300 px-4 py-3 text-sm text-gray-500 hover:border-green-500 hover:bg-green-50">
          <UploadIcon size={16} />
          {file ? file.name : isEdit ? "Click to choose a new file" : "Click to choose file"}
          <input type="file" accept="image/*" onChange={onFileChange} className="hidden" />
        </label>
      </div>

      {preview && (
        <img
          src={preview}
          alt="Preview"
          className="mt-2 h-40 w-full rounded-lg object-cover"
        />
      )}

    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Skeleton Card — shown while initial gallery loads
───────────────────────────────────────────────────────────── */
function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl border bg-white p-2 shadow-sm">
      <div className="h-40 w-full rounded-lg bg-gray-200" />
      <div className="mt-2 space-y-1.5">
        <div className="h-3 w-3/4 rounded bg-gray-200" />
        <div className="h-3 w-1/2 rounded bg-gray-200" />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Main Page Component
───────────────────────────────────────────────────────────── */
export default function MediaLibrary() {

  const [gallery, setGallery]             = useState([]);
  const [page, setPage]                   = useState(1);
  const [initialLoading, setInitialLoading] = useState(true); // first fetch skeleton
  const [loadingMore, setLoadingMore]     = useState(false);  // infinite scroll spinner
  const [hasMore, setHasMore]             = useState(true);

  const fetchedPages = useRef(new Set());

  const [uploadOpen, setUploadOpen]       = useState(false);
  const [editOpen, setEditOpen]           = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, id: null });

  const [headline, setHeadline]           = useState("");
  const [location, setLocation]           = useState("");
  const [file, setFile]                   = useState(null);
  const [preview, setPreview]             = useState(null);
  const [editId, setEditId]               = useState(null);

  // Per-action button loading states
  const [uploading, setUploading]         = useState(false);
  const [updating, setUpdating]           = useState(false);
  const [deleting, setDeleting]           = useState(false);

  const loaderRef = useRef(null);

  /* ---------------- File Preview ---------------- */
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  /* ---------------- Reset Form ---------------- */
  const resetForm = () => {
    setHeadline("");
    setLocation("");
    setFile(null);
    setPreview(null);
    setEditId(null);
    setUploadOpen(false);
    setEditOpen(false);
  };

  /* ---------------- Fetch Gallery ---------------- */
  const fetchGallery = async (currentPage) => {
    if (fetchedPages.current.has(currentPage)) return;
    fetchedPages.current.add(currentPage);

    if (currentPage === 1) {
      setInitialLoading(true);
    } else {
      setLoadingMore(true);
    }

    try {
      const res  = await fetch(`/api/gallery?page=${currentPage}`);
      const data = await res.json();
      if (!data?.data?.length) {
        setHasMore(false);
      } else {
        setGallery((prev) => {
          const existingIds = new Set(prev.map((item) => item._id));
          const newItems    = data.data.filter((item) => !existingIds.has(item._id));
          return [...prev, ...newItems];
        });
      }
    } catch (err) {
      console.error(err);
    }

    setInitialLoading(false);
    setLoadingMore(false);
  };

  useEffect(() => { fetchGallery(page); }, [page]);

  /* ---------------- Infinite Scroll ---------------- */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loadingMore && !initialLoading && hasMore) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 1 }
    );
    const current = loaderRef.current;
    if (current) observer.observe(current);
    return () => { if (current) observer.unobserve(current); };
  }, [loadingMore, initialLoading, hasMore]);

  /* ---------------- Upload ---------------- */
  const handleUpload = async () => {
    if (!file) return alert("Please select a file");
    setUploading(true);
    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("location", location);
    formData.append("heroImage", file);
    try {
      const res  = await fetch("/api/gallery", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success) {
        setGallery((prev) => [data.data, ...prev]);
        resetForm();
      } else {
        alert(data.message || "Upload failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong during upload");
    }
    setUploading(false);
  };

  /* ---------------- Update ---------------- */
  const handleUpdate = async () => {
    setUpdating(true);
    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("location", location);
    if (file) formData.append("heroImage", file);
    try {
      const res  = await fetch(`/api/gallery/${editId}`, { method: "PUT", body: formData });
      const data = await res.json();
      if (data.success) {
        setGallery((prev) =>
          prev.map((item) => (item._id === editId ? data.data : item))
        );
        resetForm();
      } else {
        alert(data.message || "Update failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong during update");
    }
    setUpdating(false);
  };

  /* ---------------- Delete ---------------- */
  const confirmDelete = async () => {
    const id = deleteConfirm.id;
    setDeleting(true);
    try {
      const res  = await fetch(`/api/gallery/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success || res.ok) {
        setGallery((prev) => prev.filter((item) => item._id !== id));
        setDeleteConfirm({ open: false, id: null });
      } else {
        alert(data.message || "Delete failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong during delete");
    }
    setDeleting(false);
  };

  /* ─────────────────────── JSX ─────────────────────────────── */
  return (
    <AdminLayout>

      <div className="space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold">Media Library</h1>
            <p className="text-gray-500">Manage images and documents for the clinic</p>
          </div>
          <button
            onClick={() => setUploadOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2 text-white shadow-md hover:bg-green-800"
          >
            <Plus size={18} />
            Upload New Media
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">

          {/* ── Initial skeleton placeholders ── */}
          {initialLoading &&
            Array.from({ length: 10 }).map((_, i) => <SkeletonCard key={i} />)
          }

          {/* ── Actual gallery items ── */}
          {!initialLoading &&
            gallery.map((item) => (
              <div
                key={item._id}
                className="group relative rounded-xl border bg-white p-2 shadow-sm hover:shadow-md"
              >
                <img
                  src={item.heroImage}
                  className="h-40 w-full rounded-lg object-cover"
                  alt={item.headline}
                />
                <div className="mt-2 text-xs">
                  <p className="truncate font-medium">{item.headline}</p>
                  <p className="text-gray-500">{item.location}</p>
                </div>

                {/* Hover Actions */}
                <div className="absolute right-2 top-2 flex gap-1 opacity-100 transition md:opacity-0 md:group-hover:opacity-100">
                  <button
                    onClick={() => {
                      setHeadline(item.headline);
                      setLocation(item.location);
                      setPreview(item.heroImage);
                      setEditId(item._id);
                      setEditOpen(true);
                    }}
                    className="rounded bg-blue-500 p-1.5 text-white hover:bg-blue-600"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => setDeleteConfirm({ open: true, id: item._id })}
                    className="rounded bg-red-500 p-1.5 text-white hover:bg-red-600"
                  >
                    <Trash size={14} />
                  </button>
                </div>
              </div>
            ))
          }

          {/* Upload Trigger Card — hide while skeletons are showing */}
          {!initialLoading && (
            <div
              onClick={() => setUploadOpen(true)}
              className="flex h-40 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 text-gray-400 hover:border-green-500 hover:bg-green-50"
            >
              <ImageIcon size={28} />
              <p className="mt-1 text-sm font-medium">Upload File</p>
            </div>
          )}

        </div>

        {/* Infinite scroll loader */}
        <div ref={loaderRef} className="flex justify-center py-6">
          {loadingMore && (
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Loader2 size={16} className="animate-spin" />
              Loading more media...
            </div>
          )}
        </div>

      </div>

      {/* ─── Upload Modal ─────────────────────────────────────── */}
      {uploadOpen && (
        <Modal title="Upload New Media" onClose={resetForm}>
          <FormFields
            headline={headline}
            setHeadline={setHeadline}
            location={location}
            setLocation={setLocation}
            file={file}
            preview={preview}
            onFileChange={handleFileChange}
            isEdit={false}
          />
          <div className="mt-6 flex justify-end gap-3">
            <button
              onClick={resetForm}
              disabled={uploading}
              className="rounded-lg border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2 text-sm text-white hover:bg-green-800 disabled:opacity-70"
            >
              {uploading ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <UploadIcon size={15} />
                  Upload
                </>
              )}
            </button>
          </div>
        </Modal>
      )}

      {/* ─── Edit Modal ───────────────────────────────────────── */}
      {editOpen && (
        <Modal title="Edit Media" onClose={resetForm}>
          <FormFields
            headline={headline}
            setHeadline={setHeadline}
            location={location}
            setLocation={setLocation}
            file={file}
            preview={preview}
            onFileChange={handleFileChange}
            isEdit={true}
          />
          <div className="mt-6 flex justify-end gap-3">
            <button
              onClick={resetForm}
              disabled={updating}
              className="rounded-lg border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleUpdate}
              disabled={updating}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-70"
            >
              {updating ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Pencil size={15} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </Modal>
      )}

      {/* ─── Delete Confirm Modal ─────────────────────────────── */}
      {deleteConfirm.open && (
        <Modal
          title="Delete Media"
          onClose={() => !deleting && setDeleteConfirm({ open: false, id: null })}
        >
          <div className="flex flex-col items-center gap-4 py-2 text-center">
            <div className="rounded-full bg-red-100 p-4">
              <AlertTriangle size={32} className="text-red-500" />
            </div>
            <p className="text-sm text-gray-600">
              Are you sure you want to delete this image? This action cannot be undone.
            </p>
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <button
              onClick={() => setDeleteConfirm({ open: false, id: null })}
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
              {deleting ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash size={15} />
                  Delete
                </>
              )}
            </button>
          </div>
        </Modal>
      )}

    </AdminLayout>
  );
}
