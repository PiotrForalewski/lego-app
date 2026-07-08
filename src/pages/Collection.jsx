import { useEffect, useState } from "react";
import SetCard from "../components/SetCard";

function Collection() {
  const [collection, setCollection] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/collection/1") // user_id = 1
      .then((res) => res.json())
      .then((data) => setCollection(data))
      .catch((err) => console.error("Błąd pobierania kolekcji:", err));
  }, []);
  useEffect(() => {
  const user_id = localStorage.getItem("user_id");
  fetch(`http://localhost:3000/collection/${user_id}`)
    .then((res) => res.json())
    .then((data) => setCollection(data));
}, []);


  return (
    <div className="min-h-screen bg-yellow-50 py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-yellow-700 mb-6 text-center">
          Moja kolekcja
        </h1>

        {collection.length === 0 ? (
          <p className="text-center text-gray-500">Brak zestawów w kolekcji.</p>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 justify-items-center">
            {collection.map((set) => (
              <SetCard key={set.id} set={set} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Collection;
