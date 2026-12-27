const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(endpoint, options = {}) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Gagal memproses permintaan.");
  }

  return data;
}

export function fetchNotes(search = "", signal) {
  const params = search ? `?search=${encodeURIComponent(search)}` : "";
  return request(`/notes${params}`, { signal });
}

export function createNote(content) {
  return request("/notes", {
    method: "POST",
    body: JSON.stringify({ content }),
  });
}

export function deleteNote(id) {
  return request(`/notes/${id}`, {
    method: "DELETE",
  });
}
