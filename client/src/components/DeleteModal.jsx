import { FiAlertTriangle, FiLoader } from "react-icons/fi";

export default function DeleteModal({ note, loading, onCancel, onConfirm }) {
  if (!note) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-rose-100 text-rose-600">
          <FiAlertTriangle className="h-5 w-5" />
        </div>
        <h3 className="text-base font-bold text-slate-900">Hapus Catatan?</h3>
        <p className="mt-1.5 text-sm text-slate-600">
          Catatan{" "}
          <span className="font-semibold text-slate-900">"{note.content}"</span>{" "}
          akan dihapus permanen.
        </p>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:opacity-60"
          >
            {loading && <FiLoader className="h-4 w-4 animate-spin" />}
            <span>Hapus</span>
          </button>
        </div>
      </div>
    </div>
  );
}
