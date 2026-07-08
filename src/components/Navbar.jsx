import { Link } from "react-router-dom";

function Navbar() {
  const userId = localStorage.getItem("user_id");

  return (
    <nav className="bg-yellow-400 text-black w-full sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

        {/* Lewa strona: logo + nawigacja */}
        <div className="flex items-center gap-6">
          <Link to="/">
            <img
              src="/lego-logo.png" // ← upewnij się, że plik istnieje w /public
              alt="LEGO Logo"
              className="h-10 w-auto"
            />
          </Link>

          <div className="flex gap-4 text-lg font-semibold">
            <Link to="/" className="hover:underline">Strona główna</Link>
            <Link to="/collection" className="hover:underline">Moja kolekcja</Link>
          </div>
        </div>

        {/* Prawa strona: logowanie/rejestracja/wyloguj */}
        <div className="flex items-center gap-3">
          {!userId ? (
            <>
              <Link
                to="/login"
                className="bg-white text-red-600 border border-red-600 font-bold px-4 py-1.5 rounded-full hover:bg-red-100 transition"
              >
                Zaloguj się
              </Link>
              <Link
                to="/register"
                className="bg-white text-red-600 border border-red-600 font-bold px-4 py-1.5 rounded-full hover:bg-red-100 transition"
              >
                Rejestracja
              </Link>
            </>
          ) : (
            <button
              onClick={() => {
                localStorage.removeItem("user_id");
                window.location.reload();
              }}
              className="bg-white text-red-600 border border-red-600 font-bold px-4 py-1.5 rounded-full hover:bg-red-100 transition"
            >
              Wyloguj
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
