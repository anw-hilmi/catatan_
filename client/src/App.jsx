import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import InputPage from "./pages/InputPage.jsx";
import ListPage from "./pages/ListPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <Navbar />
        <main className="mx-auto max-w-4xl px-4 py-8">
          <Routes>
            <Route path="/" element={<InputPage />} />
            <Route path="/catatan" element={<ListPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
