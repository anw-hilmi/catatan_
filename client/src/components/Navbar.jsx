import { NavLink } from "react-router-dom";
import { FiFileText, FiList, FiPlusCircle } from "react-icons/fi";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-indigo-600 text-white shadow-sm"
        : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
    }`;

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
            <FiFileText className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900">
              Catatan Kelas
            </h1>
            <p className="text-xs text-slate-500">
              Catat nama &amp; kelas dalam satu form
            </p>
          </div>
        </div>

        <nav className="grid grid-cols-2 gap-2 sm:flex">
          <NavLink to="/" end className={linkClass}>
            <FiPlusCircle className="h-4 w-4 shrink-0" />
            <span>Input</span>
          </NavLink>
          <NavLink to="/catatan" className={linkClass}>
            <FiList className="h-4 w-4 shrink-0" />
            <span>Lihat Catatan</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
