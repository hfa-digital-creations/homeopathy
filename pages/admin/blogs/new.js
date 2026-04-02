import { useState, useCallback } from 'react';
import { useRouter } from 'next/router';
import {
  Save, Upload, ArrowLeft, X,
  Bold, Italic, Underline as UnderlineIcon,
  List, ListOrdered, Heading2, Heading3,
  Quote, Code, Link as LinkIcon,
  AlignLeft, AlignCenter, AlignRight,
  Minus, Undo, Redo
} from 'lucide-react';
import AdminLayout from '@/components/admin/AdminLayout';

// Tiptap
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import UnderlineExt from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import LinkExt from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';

// ─── Install command (run once):
// npm install @tiptap/react @tiptap/pm @tiptap/starter-kit @tiptap/extension-underline @tiptap/extension-text-align @tiptap/extension-link @tiptap/extension-placeholder

// ─── Toolbar Button ───────────────────────────────────────────────────────────
function ToolbarBtn({ onClick, active, disabled, title, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm transition-all
        ${active ? 'bg-[#2d6a4f] text-white shadow-sm' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'}
        ${disabled ? 'cursor-not-allowed opacity-30' : 'cursor-pointer'}`}
    >
      {children}
    </button>
  );
}

const Divider = () => <div className="mx-1 h-6 w-px bg-gray-200" />;

// ─── Rich Editor ──────────────────────────────────────────────────────────────
function RichEditor({ value, onChange }) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3] } }),
      UnderlineExt,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      LinkExt.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: 'Start writing your amazing article…' }),
    ],
    content: value || '',
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: {
        class: 'min-h-[320px] px-5 py-4 outline-none',
      },
    },
  });

  const setLink = useCallback(() => {
    if (!editor) return;
    const prev = editor.getAttributes('link').href;
    const url = window.prompt('Enter URL', prev || 'https://');
    if (url === null) return;
    if (url === '') { editor.chain().focus().unsetLink().run(); return; }
    editor.chain().focus().setLink({ href: url }).run();
  }, [editor]);

  const wordCount = editor
    ? editor.getText().trim().split(/\s+/).filter(Boolean).length
    : 0;

  if (!editor) return (
    <div className="min-h-[320px] animate-pulse rounded-xl bg-gray-100" />
  );

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-all focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-500/20">
      {/* ── Toolbar ── */}
      <div className="flex flex-wrap items-center gap-0.5 border-b border-gray-100 bg-gray-50 px-3 py-2">

        <ToolbarBtn onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} title="Undo">
          <Undo size={14} />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} title="Redo">
          <Redo size={14} />
        </ToolbarBtn>

        <Divider />

        <ToolbarBtn onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive('heading', { level: 2 })} title="Heading 2">
          <Heading2 size={14} />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} active={editor.isActive('heading', { level: 3 })} title="Heading 3">
          <Heading3 size={14} />
        </ToolbarBtn>

        <Divider />

        <ToolbarBtn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive('bold')} title="Bold (Ctrl+B)">
          <Bold size={14} />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive('italic')} title="Italic (Ctrl+I)">
          <Italic size={14} />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive('underline')} title="Underline (Ctrl+U)">
          <UnderlineIcon size={14} />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleCode().run()} active={editor.isActive('code')} title="Inline Code">
          <Code size={14} />
        </ToolbarBtn>
        <ToolbarBtn onClick={setLink} active={editor.isActive('link')} title="Insert Link">
          <LinkIcon size={14} />
        </ToolbarBtn>

        <Divider />

        <ToolbarBtn onClick={() => editor.chain().focus().setTextAlign('left').run()} active={editor.isActive({ textAlign: 'left' })} title="Align Left">
          <AlignLeft size={14} />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().setTextAlign('center').run()} active={editor.isActive({ textAlign: 'center' })} title="Align Center">
          <AlignCenter size={14} />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().setTextAlign('right').run()} active={editor.isActive({ textAlign: 'right' })} title="Align Right">
          <AlignRight size={14} />
        </ToolbarBtn>

        <Divider />

        <ToolbarBtn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive('bulletList')} title="Bullet List">
          <List size={14} />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive('orderedList')} title="Numbered List">
          <ListOrdered size={14} />
        </ToolbarBtn>

        <Divider />

        <ToolbarBtn onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive('blockquote')} title="Blockquote">
          <Quote size={14} />
        </ToolbarBtn>
        <ToolbarBtn onClick={() => editor.chain().focus().setHorizontalRule().run()} title="Divider Line">
          <Minus size={14} />
        </ToolbarBtn>

        {/* Word count */}
        <span className="ml-auto text-xs text-gray-400">
          {wordCount} {wordCount === 1 ? 'word' : 'words'}
        </span>
      </div>

      {/* ── Editor area ── */}
      <EditorContent editor={editor} />
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function CreateBlog() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: '',
    category: 'Homeopathy Treatments',
    content: '',
    author: 'Admin',
    visibility: 'Public',
    is_publishing: true,
    // tags: []
  });

  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [tagInput, setTagInput] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) { setImageFile(file); setPreview(URL.createObjectURL(file)); }
  };

  // const addTag = (e) => {
  //   if (e.key === 'Enter' && tagInput.trim()) {
  //     e.preventDefault();
  //     if (!formData.tags.includes(tagInput.trim())) {
  //       setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
  //     }
  //     setTagInput('');
  //   }
  // };

  // const removeTag = (i) =>
  //   setFormData({ ...formData, tags: formData.tags.filter((_, idx) => idx !== i) });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const token = localStorage.getItem("token");
    const data = new FormData();

    // add form fields
    data.append("title", formData.title);
    data.append("category", formData.category);
    data.append("content", formData.content);
    data.append("author", formData.author);
    data.append("visibility", formData.visibility);
    data.append("is_publishing", formData.is_publishing);

    // image
    if (imageFile) {
      data.append("featuredImage", imageFile);
    }

    try {
      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: data,
      });

      if (res.ok) {
        router.push("/admin/blogs");
      } else {
        const err = await res.json();
        alert(err.message || "Something went wrong");
      }

    } catch (error) {
      console.error("Submission Error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout>
      {/* Tiptap editor styles */}
      <style>{`
        .ProseMirror p.is-editor-empty:first-child::before {
          content: attr(data-placeholder);
          float: left; color: #adb5bd;
          pointer-events: none; height: 0;
        }
        .ProseMirror:focus { outline: none; }
        .ProseMirror p { margin-bottom: 0.6rem; line-height: 1.75; color: #374151; }
        .ProseMirror h2 { font-size: 1.25rem; font-weight: 700; margin: 1.2rem 0 0.5rem; color: #111827; }
        .ProseMirror h3 { font-size: 1.05rem; font-weight: 600; margin: 1rem 0 0.4rem; color: #111827; }
        .ProseMirror ul { list-style: disc; padding-left: 1.5rem; margin-bottom: 0.6rem; }
        .ProseMirror ol { list-style: decimal; padding-left: 1.5rem; margin-bottom: 0.6rem; }
        .ProseMirror li { margin-bottom: 0.2rem; color: #374151; }
        .ProseMirror blockquote { border-left: 3px solid #2d6a4f; padding-left: 1rem; color: #6b7280; margin: 0.75rem 0; font-style: italic; }
        .ProseMirror code { background: #f3f4f6; padding: 2px 5px; border-radius: 4px; font-size: 0.85em; color: #1f2937; }
        .ProseMirror hr { border: none; border-top: 2px solid #e5e7eb; margin: 1.2rem 0; }
        .ProseMirror a { color: #2d6a4f; text-decoration: underline; cursor: pointer; }
        .ProseMirror strong { font-weight: 700; }
        .ProseMirror em { font-style: italic; }
      `}</style>

      <form onSubmit={handleSubmit} className="mx-auto max-w-6xl pb-20">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex items-center gap-2 font-medium text-gray-500 hover:text-gray-800"
          >
            <ArrowLeft size={20} /> Back to List
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center gap-2 rounded-xl bg-[#2d6a4f] px-6 py-2 font-semibold text-white shadow-lg shadow-green-900/10 transition-colors hover:bg-[#1e4a36] disabled:opacity-60"
          >
            <Save size={18} /> {submitting ? 'Saving…' : 'Save Post'}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* ── Main Content ── */}
          <div className="space-y-6 lg:col-span-2">
            <div className="space-y-5 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">

              {/* Title */}
              <div>
                <label className="mb-2 block text-sm font-bold text-gray-700">Blog Title *</label>
                <input
                  required
                  type="text"
                  value={formData.title}
                  placeholder="e.g. Benefits of Arnica for Muscle Pain"
                  className="w-full rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 outline-none transition-all focus:ring-2 focus:ring-green-500"
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              {/* Category & Author */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">Category *</label>
                  <select
                    value={formData.category}
                    className="w-full rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option>Homeopathy Treatments</option>
                    <option>Chronic Diseases</option>
                    <option>Kidney Health</option>
                    <option>Urinary Disorders</option>
                    <option>Women&lsquo;s Health</option>
                    <option>Child Health</option>
                    <option>Skin Diseases</option>
                    <option>Lifestyle & Wellness</option>
                    <option>Patient Success Stories</option>
                    <option>Clinic Updates</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">Author</label>
                  <input
                    type="text"
                    value={formData.author}
                    placeholder="Author name"
                    className="w-full rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  />
                </div>
              </div>

              {/* Rich Text Editor */}
              <div>
                <label className="mb-2 block text-sm font-bold text-gray-700">Content *</label>
                <RichEditor
                  value={formData.content}
                  onChange={(html) => setFormData({ ...formData, content: html })}
                />
              </div>

              {/* Tags */}
              {/* <div>
                <label className="mb-2 block text-sm font-bold text-gray-700">Tags</label>
                <div className="flex min-h-[48px] flex-wrap gap-2 rounded-xl border border-gray-100 bg-gray-50 p-2">
                  {formData.tags.map((tag, i) => (
                    <span key={i} className="flex items-center gap-1 rounded-lg bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                      {tag}
                      <button type="button" onClick={() => removeTag(i)}><X size={14} /></button>
                    </span>
                  ))}
                  <input
                    type="text"
                    value={tagInput}
                    onKeyDown={addTag}
                    onChange={(e) => setTagInput(e.target.value)}
                    placeholder="Press Enter to add tags…"
                    className="min-w-[140px] flex-1 bg-transparent px-2 py-1 text-sm outline-none"
                  />
                </div>
              </div> */}
            </div>
          </div>

          {/* ── Sidebar ── */}
          <div className="space-y-6">
            {/* Publishing */}
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 font-bold text-gray-800">Publishing</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Visibility</span>
                  <select
                    value={formData.visibility}
                    onChange={(e) => setFormData({ ...formData, visibility: e.target.value })}
                    className="cursor-pointer bg-transparent font-bold text-green-600 outline-none"
                  >
                    <option value="Public">Public</option>
                    <option value="Private">Private</option>
                  </select>
                </div>
                {/* <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Auto-Publish</span>
                  <input
                    type="checkbox"
                    checked={formData.is_publishing}
                    onChange={(e) => setFormData({ ...formData, is_publishing: e.target.checked })}
                    className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                  />
                </div> */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-[#2d6a4f] py-3 font-bold text-white transition-colors hover:bg-[#1b4332] disabled:opacity-60"
                >
                  {submitting ? 'Publishing…' : 'PUBLISH NOW'}
                </button>
              </div>
            </div>

            {/* Featured Image */}
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 font-bold text-gray-800">Featured Image</h3>
              <label className="relative flex min-h-[200px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-gray-200 p-4 transition-all hover:bg-gray-50">
                {preview ? (
                  <div className="group relative h-full w-full">
                    <img src={preview} className="h-full w-full rounded-xl object-cover" alt="Preview" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                      <Upload className="text-white" size={24} />
                    </div>
                  </div>
                ) : (
                  <>
                    <Upload className="mb-2 text-gray-400" size={30} />
                    <span className="px-4 text-center text-xs text-gray-500">
                      Click to upload image<br />Recommended: 1200×630px
                    </span>
                  </>
                )}
                <input type="file" className="hidden" onChange={handleImage} accept="image/*" />
              </label>
            </div>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
}