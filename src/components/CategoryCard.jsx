import { useNavigate } from "react-router-dom";

function CategoryCard({ name }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/category/${name.toLowerCase()}`)}
      className="px-6 py-3 bg-indigo-100 text-indigo-700 rounded-lg shadow hover:bg-indigo-200 transition font-medium"
    >
      {name}
    </button>
  );
}

export default CategoryCard;
