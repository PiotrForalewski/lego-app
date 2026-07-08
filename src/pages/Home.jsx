import { useEffect, useState } from "react";
import SetCard from "../components/SetCard";

function Home() {
  const [sets, setSets] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/sets")
      .then((res) => res.json())
      .then((data) => setSets(data))
      .catch((err) => console.error("Błąd pobierania zestawów:", err));
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-indigo-700 text-center mb-6">
          Przegląd zestawów LEGO
        </h1>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 justify-items-center">
          {sets.map((set) => (
            <SetCard key={set.id} set={set} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
