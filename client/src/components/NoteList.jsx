import {
  FiCalendar,
  FiClock,
  FiInbox,
  FiLoader,
  FiTrash2,
} from "react-icons/fi";
import { formatDateTime } from "../utils/formatDate.js";

export default function NoteList({ notes, loading, search, onRequestDelete }) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white py-14 text-slate-500">
        <FiLoader className="mb-2 h-6 w-6 animate-spin text-indigo-600" />
        <p className="text-sm">Memuat catatan...</p>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-14 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <FiInbox className="h-6 w-6" />
        </div>
        <p className="text-sm font-semibold text-slate-700">
          {search ? "Catatan tidak ditemukan" : "Belum ada catatan"}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {search
            ? `Tidak ada hasil untuk "${search}".`
            : "Tambahkan catatan baru melalui halaman Input."}
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Tampilan Kartu (Mobile) */}
      <div className="space-y-3 md:hidden">
        {notes.map((note) => {
          const { date, time } = formatDateTime(note.created_at);
          return (
            <div
              key={note.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="break-words text-sm font-semibold text-slate-900">
                  {note.content}
                </p>
                <button
                  type="button"
                  onClick={() => onRequestDelete(note)}
                  aria-label="Hapus catatan"
                  className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-2.5 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <FiCalendar className="h-3.5 w-3.5 text-indigo-500" />
                  {date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiClock className="h-3.5 w-3.5 text-indigo-500" />
                  {time}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tampilan Tabel (Desktop) */}
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-3.5 font-semibold">No</th>
              <th className="px-5 py-3.5 font-semibold">Nama &amp; Kelas</th>
              <th className="px-5 py-3.5 font-semibold">Tanggal</th>
              <th className="px-5 py-3.5 font-semibold">Jam</th>
              <th className="px-5 py-3.5 text-right font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {notes.map((note, idx) => {
              const { date, time } = formatDateTime(note.created_at);
              return (
                <tr key={note.id} className="transition hover:bg-indigo-50/40">
                  <td className="px-5 py-3.5 text-slate-400">{idx + 1}</td>
                  <td className="px-5 py-3.5 font-medium text-slate-900">
                    {note.content}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <FiCalendar className="h-3.5 w-3.5 text-indigo-500" />
                      {date}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <FiClock className="h-3.5 w-3.5 text-indigo-500" />
                      {time}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onRequestDelete(note)}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-600 transition hover:bg-rose-50"
                    >
                      <FiTrash2 className="h-3.5 w-3.5" />
                      <span>Hapus</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
