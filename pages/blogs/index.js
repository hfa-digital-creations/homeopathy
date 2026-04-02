"use client";
import UserLayout from "@/components/user/UserLayout";
import { useState, useEffect, useRef } from "react";

// ─── Google Fonts ─────────────────────────────────────────────────────────────
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=DM+Sans:wght@300;400;500&display=swap');
    .font-playfair { font-family: 'Playfair Display', serif; }
    .font-dm { font-family: 'DM Sans', sans-serif; }
    @keyframes shimmer { to { background-position: -200% 0; } }
    @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
    .animate-shimmer { background: linear-gradient(90deg,#f0f0f0 25%,#e0e0e0 50%,#f0f0f0 75%); background-size: 200% 100%; animation: shimmer 1.4s infinite; }
    .animate-fade-up { animation: fadeUp 0.5s both; }
    .animate-fade-up-d1 { animation: fadeUp 0.5s 0.1s both; }
    .line-clamp-2 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
    .blog-card { box-shadow: 0 2px 16px rgba(0,0,0,0.06); }
    .blog-card:hover { box-shadow: 0 20px 60px rgba(0,0,0,0.12); }
  `}</style>
);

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

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
const readTime = (text = "") => `${Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200))} min read`;
const excerpt = (html = "", max = 115) => {
  const plain = html.replace(/<[^>]*>/g, "");
  return plain.length > max ? plain.slice(0, max) + "…" : plain;
};

const CAT_PALETTE = {
  Homeopathy: { accent: "#3d8b6e", light: "#e6f4ee" },
  Remedies:   { accent: "#c0622a", light: "#fdf0e8" },
  Research:   { accent: "#2a5fc0", light: "#e8eefa" },
  Wellness:   { accent: "#8b3d6e", light: "#f4e6f0" },
  default:    { accent: "#5a5a5a", light: "#f0f0f0" },
};
const pal = (cat) => CAT_PALETTE[cat] || CAT_PALETTE.default;

// ─── Icons ────────────────────────────────────────────────────────────────────
const Icon = {
  Search: () => <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  X:      () => <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Back:   () => <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  Cal:    () => <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  Clock:  () => <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  User:   () => <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  ChevL:  () => <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>,
  ChevR:  () => <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>,
  Tag:    () => <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>,
};

// ─── Skeleton ─────────────────────────────────────────────────────────────────
const Skel = ({ cls = "" }) => <div className={`animate-shimmer rounded ${cls}`} />;

const SkeletonCard = () => (
  <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
    <Skel cls="w-full h-52 rounded-none" />
    <div className="flex flex-col gap-3 p-6">
      <Skel cls="w-1/2 h-3" /><Skel cls="w-full h-5" /><Skel cls="w-3/4 h-5" />
      <Skel cls="w-full h-3" /><Skel cls="w-5/6 h-3" />
    </div>
  </div>
);

// ─── Meta ─────────────────────────────────────────────────────────────────────
const Meta = ({ icon, label }) => (
  <span className="font-dm flex items-center gap-1.5 text-xs text-gray-400">
    <span className="opacity-60">{icon}</span>{label}
  </span>
);

// ─── Blog Card ────────────────────────────────────────────────────────────────
function BlogCard({ post, onOpen, index }) {
  const p = pal(post.category);
  return (
    <article
      onClick={() => onOpen(post)}
      className="blog-card group cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1.5"
      style={{ animation: `fadeUp 0.5s ${index * 80}ms both` }}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-gray-100">
        {post.featuredImage ? (
          <img
            src={post.featuredImage}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => { e.target.style.display = "none"; }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${p.light}, ${p.accent}22)` }}>
            <span className="text-5xl opacity-20">✦</span>
          </div>
        )}
        <span
          className="font-dm absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white"
          style={{ background: p.accent }}
        >
          {post.category}
        </span>
      </div>

      {/* Body */}
      <div className="p-6">
        <h2 className="font-playfair mb-2.5 line-clamp-2 text-lg font-bold leading-snug text-gray-900">
          {post.title}
        </h2>
        <p className="font-dm mb-4 text-sm leading-relaxed text-gray-500">{excerpt(post.content)}</p>

        <div className="flex flex-wrap items-center gap-3">
          <Meta icon={<Icon.User />}  label={post.author} />
          <Meta icon={<Icon.Cal />}   label={fmtDate(post.createdAt)} />
          <Meta icon={<Icon.Clock />} label={readTime(post.content)} />
        </div>

        {post.tags?.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {post.tags.slice(0, 3).map((t) => (
              <span key={t} className="font-dm rounded-full px-2.5 py-1 text-xs font-medium"
                style={{ color: p.accent, background: p.light }}>#{t}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

// ─── Blog Detail ──────────────────────────────────────────────────────────────
function BlogDetail({ post, onBack }) {
  const p = pal(post.category);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, []);

  return (
    <div className="animate-fade-up">
      <button
        onClick={onBack}
        className="font-dm mb-8 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2 text-sm text-gray-600 transition-colors hover:bg-gray-50"
      >
        <Icon.Back /> Back to Articles
      </button>

      {post.featuredImage && (
        <div className="mb-10 h-72 overflow-hidden rounded-2xl shadow-2xl md:h-96">
          <img src={post.featuredImage} alt={post.title} className="h-full w-full object-cover" />
        </div>
      )}

      <span
        className="font-dm mb-5 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white"
        style={{ background: p.accent }}
      >
        {post.category}
      </span>

      <h1 className="font-playfair mb-6 max-w-3xl text-3xl font-bold leading-tight text-gray-900 md:text-4xl lg:text-5xl">
        {post.title}
      </h1>

      <div className="mb-9 flex flex-wrap gap-6 border-b border-gray-100 pb-9">
        <Meta icon={<Icon.User />}  label={post.author} />
        <Meta icon={<Icon.Cal />}   label={fmtDate(post.createdAt)} />
        <Meta icon={<Icon.Clock />} label={readTime(post.content)} />
      </div>

      <div
        className="font-dm max-w-3xl text-base leading-loose text-gray-700"
        dangerouslySetInnerHTML={{ __html: post.content?.replace(/\n/g, "<br/>") || "" }}
      />

      {post.tags?.length > 0 && (
        <div className="mt-12 border-t border-gray-100 pt-8">
          <div className="font-dm mb-4 flex items-center gap-2 text-xs font-medium text-gray-400">
            <Icon.Tag /> Tags
          </div>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span key={t} className="font-dm rounded-full px-4 py-1.5 text-sm font-medium"
                style={{ color: p.accent, background: p.light }}>#{t}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────
const EmptyState = ({ query }) => (
  <div className="animate-fade-up py-24 text-center">
    <div className="mb-5 text-5xl">🔍</div>
    <h3 className="font-playfair mb-3 text-2xl text-gray-800">No articles found</h3>
    <p className="font-dm text-sm text-gray-400">
      {query ? `No results for "${query}"` : "No articles published yet."}
    </p>
  </div>
);

// ─── Pagination Button ────────────────────────────────────────────────────────
const PaginationBtn = ({ children, onClick, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors font-dm text-sm font-medium
      ${disabled
        ? "border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed"
        : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50 cursor-pointer"}`}
  >
    {children}
  </button>
);

// ─── Search Input ─────────────────────────────────────────────────────────────
function SearchInput({ value, onChange }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-300">
        <Icon.Search />
      </span>
      <input
        type="text"
        placeholder="Search articles…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="font-dm w-full rounded-full border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-9 text-sm text-gray-800 outline-none transition-colors placeholder:text-gray-400 focus:border-[#3d8b6e]"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 flex -translate-y-1/2 text-gray-300 hover:text-gray-500"
        >
          <Icon.X />
        </button>
      )}
    </div>
  );
}

// ─── Main Blog Page ───────────────────────────────────────────────────────────
export default function BlogPage() {
  const [posts, setPosts]           = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 6, totalPages: 1 });
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [search, setSearch]         = useState("");
  const [debouncedSearch, setDS]    = useState("");
  const [category, setCategory]     = useState("All");
  const [categories, setCategories] = useState(["All"]);
  const [activePage, setActivePage] = useState(1);
  const [selectedPost, setSelected] = useState(null);
  const searchTimer                 = useRef(null);
  const listRef                     = useRef(null);

  useEffect(() => {
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => { setDS(search); setActivePage(1); }, 420);
    return () => clearTimeout(searchTimer.current);
  }, [search]);

  useEffect(() => { setActivePage(1); }, [category]);

  useEffect(() => {
    (async () => {
      setLoading(true); setError(null);
      try {
        const params = new URLSearchParams({
          page: activePage, limit: pagination.limit,
          ...(debouncedSearch && { search: debouncedSearch }),
          ...(category !== "All" && { category }),
        });
        const res = await apiRequest(`/blogs?${params}`);
        setPosts(res.data || []);
        setPagination(res.pagination || { total: 0, page: 1, limit: 6, totalPages: 1 });
        if (res.data?.length) {
          const cats = ["All", ...new Set(res.data.map((p) => p.category).filter(Boolean))];
          setCategories((prev) => ["All", ...new Set([...prev.slice(1), ...cats.slice(1)])]);
        }
      } catch (err) { setError(err.message); }
      finally { setLoading(false); }
    })();
  }, [activePage, debouncedSearch, category]);

  const handleOpen = (post) => { setSelected(post); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const handleBack = () => {
    setSelected(null);
    setTimeout(() => listRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  };
  const handlePage = (p) => {
    setActivePage(p);
    setTimeout(() => listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  return (
    <UserLayout>
      <FontLoader />
      <div className="font-dm min-h-screen bg-[#f7f6f2]">

        

        {/* Main */}
        <main className="mx-auto max-w-6xl px-6 pb-20 pt-10" ref={listRef}>
          {selectedPost ? (
            <BlogDetail post={selectedPost} onBack={handleBack} />
          ) : (
            <>
              {/* Hero */}
              <div className="animate-fade-up mb-10">
                <h2 className="font-playfair mb-3 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
                  Latest{" "}
                  <em className="not-italic" style={{ color: "#3d8b6e" }}>Articles</em>
                </h2>
                <p className="font-dm max-w-md text-base leading-relaxed text-gray-500">
                  Explore evidence-based insights on homeopathy, natural remedies, and holistic wellness.
                </p>
              </div>

              {/* Mobile search */}
              <div className="mb-5">
                <SearchInput value={search} onChange={setSearch} />
              </div>

              {/* Category filters */}
              {/* <div className="animate-fade-up-d1 mb-7 flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const active = cat === category;
                  const p = cat === "All" ? { accent: "#1a1a1a" } : pal(cat);
                  return (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className="font-dm cursor-pointer rounded-full border-[1.5px] px-5 py-1.5 text-[13px] font-medium transition-all duration-200"
                      style={{
                        borderColor: active ? p.accent : "#e0e0e0",
                        background: active ? p.accent : "#fff",
                        color: active ? "#fff" : "#555",
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div> */}

              {/* Count */}
              {!loading && (
                <p className="font-dm mb-6 text-xs text-gray-400">
                  {pagination.total > 0
                    ? `Showing ${posts.length} of ${pagination.total} article${pagination.total !== 1 ? "s" : ""}`
                    : "No articles found"}
                </p>
              )}

              {/* Error */}
              {error && (
                <div className="font-dm mb-7 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
                  ⚠️ {error}
                </div>
              )}

              {/* Grid */}
              {loading ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
                </div>
              ) : posts.length === 0 ? (
                <EmptyState query={debouncedSearch} />
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {posts.map((post, i) => (
                    <BlogCard key={post._id} post={post} onOpen={handleOpen} index={i} />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {pagination.totalPages > 1 && !loading && (
                <div className="mt-14 flex items-center justify-center gap-2">
                  <PaginationBtn onClick={() => handlePage(activePage - 1)} disabled={activePage === 1}>
                    <Icon.ChevL />
                  </PaginationBtn>

                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => {
                    const isCurrent = p === activePage;
                    return (
                      <button
                        key={p}
                        onClick={() => handlePage(p)}
                        className={`w-10 h-10 rounded-xl text-sm font-medium font-dm transition-colors cursor-pointer border-[1.5px]
                          ${isCurrent
                            ? "bg-gray-900 text-white border-gray-900"
                            : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50"}`}
                      >
                        {p}
                      </button>
                    );
                  })}

                  <PaginationBtn onClick={() => handlePage(activePage + 1)} disabled={activePage === pagination.totalPages}>
                    <Icon.ChevR />
                  </PaginationBtn>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </UserLayout>
  );
}