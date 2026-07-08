import { useParams } from "react-router-dom";
import { sets } from "../services/setsData";
import SetCard from "../components/SetCard";

function CategoryPage() {
  const { name } = useParams();
  const filtered = sets.filter((set) => set.category.toLowerCase() === name);

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-indigo-700 mb-6 capitalize">Kategoria: {name}</h1>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map((set) => (
            <SetCard key={set.id} set={set} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default CategoryPage;
