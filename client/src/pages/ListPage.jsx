import { useEffect, useState } from "react";
import { FiAlertCircle } from "react-icons/fi";
import SearchBar from "../components/SearchBar.jsx";
import NoteList from "../components/NoteList.jsx";
import DeleteModal from "../components/DeleteModal.jsx";
import { deleteNote, fetchNotes } from "../services/api.js";

export default function ListPage() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedNote, setSelectedNote] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetchNotes(search.trim(), controller.signal);
        setNotes(res.data || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search]);

  const handleConfirmDelete = async () => {
    if (!selectedNote) return;
    setDeleting(true);
    setError("");
    try {
      await deleteNote(selectedNote.id);
      setNotes((prev) => prev.filter((item) => item.id !== selectedNote.id));
      setSelectedNote(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Daftar Catatan</h2>
          <p className="text-sm text-slate-500">
            Total {notes.length} catatan ditampilkan
          </p>
        </div>
        <div className="w-full sm:w-72">
          <SearchBar value={search} onChange={setSearch} />
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <FiAlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <NoteList
        notes={notes}
        loading={loading}
        search={search.trim()}
        onRequestDelete={setSelectedNote}
      />

      <DeleteModal
        note={selectedNote}
        loading={deleting}
        onCancel={() => setSelectedNote(null)}
        onConfirm={handleConfirmDelete}
      />
    </section>
  );
}
