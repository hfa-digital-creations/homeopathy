import { useState, useEffect, useRef } from "react";
import UserLayout from "@/components/user/UserLayout";

// ─── API Helper ───────────────────────────────────────────────────────────────
async function apiRequest(endpoint, options = {}) {
  let token = null;
  if (typeof window !== "undefined") token = localStorage.getItem("token");
  const headers = { "Content-Type": "application/json", ...options.headers };
  if (token && token !== "null") headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`/api${endpoint}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "API Error");
  return data;
}

// ─── Icons ────────────────────────────────────────────────────────────────────
const MapPin = () => (
  <svg className="h-3 w-3 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const X = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const ChevL = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);
const ChevR = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

// ─── Lightbox ─────────────────────────────────────────────────────────────────
function Lightbox({ items, activeIndex, onClose }) {
  const [cur, setCur] = useState(activeIndex);
  const prev = () => setCur((c) => (c > 0 ? c - 1 : items.length - 1));
  const next = () => setCur((c) => (c < items.length - 1 ? c + 1 : 0));

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, []);

  const item = items[cur];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(5,5,5,0.94)", animation: "lbFadeIn 0.2s both" }}
      onClick={onClose}
    >
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4">
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/60">
          {cur + 1} / {items.length}
        </span>
        <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20">
          <X />
        </button>
      </div>

      <button
        onClick={(e) => { e.stopPropagation(); prev(); }}
        className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25"
      >
        <ChevL />
      </button>

      <div
        className="mx-16 flex max-h-[80vh] max-w-3xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
        key={cur}
        style={{ animation: "lbSlide 0.2s both" }}
      >
        <img
          src={item.heroImage}
          alt={item.headline}
          className="max-h-[68vh] max-w-full rounded-2xl object-contain shadow-2xl"
        />
        <div className="mt-4 text-center">
          <p className="text-base font-semibold text-white">{item.headline}</p>
          {item.location && (
            <p className="mt-1 flex items-center justify-center gap-1 text-sm text-white/50">
              <MapPin /> {item.location}
            </p>
          )}
        </div>
      </div>

      <button
        onClick={(e) => { e.stopPropagation(); next(); }}
        className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25"
      >
        <ChevR />
      </button>

      <div className="absolute bottom-4 left-1/2 flex max-w-[90vw] -translate-x-1/2 gap-2 overflow-x-auto pb-1">
        {items.map((it, i) => (
          <button
            key={it._id}
            onClick={(e) => { e.stopPropagation(); setCur(i); }}
            className={`h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
              i === cur ? "scale-110 border-white" : "border-transparent opacity-40 hover:opacity-70"
            }`}
          >
            <img src={it.heroImage} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Gallery Card — always-visible text ──────────────────────────────────────
function GalleryCard({ item, index, onOpen }) {
  return (
    <div
      onClick={() => onOpen(index)}
      className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      style={{ animation: `gridFadeUp 0.4s ${(index % 8) * 60}ms both` }}
    >
      {/* Square image frame */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={item.heroImage}
          alt={item.headline}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => { e.currentTarget.style.display = "none"; }}
        />
      </div>

      {/* Always-visible caption */}
      <div className="px-3 py-2.5">
        <p className="line-clamp-1 text-sm font-semibold text-gray-800">{item.headline}</p>
        {item.location && (
          <p className="mt-0.5 flex items-center gap-1 text-xs text-gray-400">
            <MapPin /> {item.location}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Skeleton Card ────────────────────────────────────────────────────────────
const SkeletonCard = () => (
  <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
    <div
      className="aspect-square w-full"
      style={{
        background: "linear-gradient(90deg,#f0f0f0 25%,#e8e8e8 50%,#f0f0f0 75%)",
        backgroundSize: "200% 100%",
        animation: "shimmer 1.4s infinite",
      }}
    />
    <div className="flex flex-col gap-2 px-3 py-2.5">
      <div className="h-3 w-3/4 rounded"
        style={{ background: "linear-gradient(90deg,#f0f0f0 25%,#e8e8e8 50%,#f0f0f0 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.4s infinite" }} />
      <div className="h-3 w-1/2 rounded"
        style={{ background: "linear-gradient(90deg,#f0f0f0 25%,#e8e8e8 50%,#f0f0f0 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.4s infinite" }} />
    </div>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function GalleryPage() {
  const [items, setItems]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [visible, setVisible]   = useState(8);
  const loaderRef               = useRef(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await apiRequest("/gallery?limit=100");
        setItems(res.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Intersection Observer — load more on scroll
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible((v) => Math.min(v + 8, items.length)); },
      { threshold: 0.1 }
    );
    if (loaderRef.current) obs.observe(loaderRef.current);
    return () => obs.disconnect();
  }, [items.length]);

  return (
    <UserLayout>
      <style>{`
        @keyframes shimmer    { to { background-position: -200% 0; } }
        @keyframes lbFadeIn   { from { opacity: 0; } to { opacity: 1; } }
        @keyframes lbSlide    { from { opacity: 0; transform: scale(0.96) translateY(8px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        @keyframes gridFadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes heroFadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes dotBounce  { 0%,80%,100% { transform: scale(0); } 40% { transform: scale(1); } }
        .line-clamp-1         { display:-webkit-box; -webkit-line-clamp:1; -webkit-box-orient:vertical; overflow:hidden; }
      `}</style>

      {/* ── Hero Header ── */}
      <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50 px-4 pb-12 pt-14 sm:px-6">
        <div className="mx-auto max-w-6xl" style={{ animation: "heroFadeUp 0.6s both" }}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-green-600">Our Gallery</p>
          <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
            Moments &amp; Milestones
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-gray-500">
            A visual journey through our health camps, community outreach events, and clinic activities.
          </p>
          {!loading && items.length > 0 && (
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-1.5 text-sm font-medium text-green-700">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              {items.length} Photos
            </div>
          )}
        </div>
      </div>

      {/* ── Grid ── */}
      <div className="mx-auto max-w-6xl px-4 py-10 pb-20 sm:px-6">

        {/* Loading skeletons */}
        {loading && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
            ⚠️ {error}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && items.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-gray-300">
            <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            <p className="mt-4 font-medium text-gray-400">No photos yet</p>
          </div>
        )}

        {/* Cards */}
        {!loading && items.length > 0 && (
          <>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {items.slice(0, visible).map((item, i) => (
                <GalleryCard key={item._id} item={item} index={i} onOpen={setLightbox} />
              ))}
            </div>

            {/* Infinite scroll trigger */}
            {visible < items.length && (
              <div ref={loaderRef} className="mt-8 flex justify-center">
                <div className="flex gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="h-2 w-2 rounded-full bg-green-300"
                      style={{ animation: `dotBounce 1s ${i * 150}ms infinite` }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* All loaded indicator */}
            {visible >= items.length && items.length > 8 && (
              <p className="mt-10 text-center text-xs font-medium uppercase tracking-widest text-gray-300">
                All {items.length} photos loaded
              </p>
            )}
          </>
        )}
      </div>

      {/* ── Lightbox ── */}
      {lightbox !== null && (
        <Lightbox items={items} activeIndex={lightbox} onClose={() => setLightbox(null)} />
      )}
    </UserLayout>
  );
}