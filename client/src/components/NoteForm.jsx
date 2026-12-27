import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiAlertCircle,
  FiArrowRight,
  FiCheckCircle,
  FiLoader,
  FiPlusCircle,
} from "react-icons/fi";
import { createNote } from "../services/api.js";

export default function NoteForm() {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = content.trim();

    if (trimmed.length < 2) {
      setFeedback({
        type: "error",
        message: "Nama dan kelas minimal 2 karakter.",
      });
      return;
    }

    setLoading(true);
    setFeedback(null);

    try {
      const res = await createNote(trimmed);
      setContent("");
      setFeedback({
        type: "success",
        message: res.message || "Catatan berhasil disimpan.",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">Tambah Catatan</h2>
        <p className="mt-1 text-sm text-slate-500">
          Masukkan nama dan kelas sekaligus pada satu kolom di bawah ini.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="note-content"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Nama &amp; Kelas
          </label>
          <input
            id="note-content"
            type="text"
            value={content}
            maxLength={255}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Contoh: Ahmad Fauzi - 9A"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <div className="mt-1.5 flex justify-end">
            <span className="text-xs text-slate-400">
              {content.length}/255 karakter
            </span>
          </div>
        </div>

        {feedback && (
          <div
            className={`flex items-start gap-2.5 rounded-xl px-4 py-3 text-sm ${
              feedback.type === "success"
                ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border border-rose-200 bg-rose-50 text-rose-700"
            }`}
          >
            {feedback.type === "success" ? (
              <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {loading ? (
              <FiLoader className="h-4 w-4 animate-spin" />
            ) : (
              <FiPlusCircle className="h-4 w-4" />
            )}
            <span>{loading ? "Menyimpan..." : "Simpan Catatan"}</span>
          </button>

          <Link
            to="/catatan"
            className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-indigo-600 transition hover:text-indigo-800"
          >
            <span>Lihat daftar catatan</span>
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </form>
    </div>
  );
}
