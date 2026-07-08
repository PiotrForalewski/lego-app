function SetCard({ set }) {
  const handleAddToCollection = () => {
    fetch("http://localhost:3000/collection", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: localStorage.getItem("user_id"),
    
        set_id: set.id,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        alert("Zestaw dodany do kolekcji!");
        console.log("Dodano:", data);
      })
      .catch((err) => {
        console.error("Błąd dodawania do kolekcji:", err);
        alert("Wystąpił błąd.");
      });
  };

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden w-full max-w-xs">
      <div className="aspect-[4/3] bg-gray-100">
        <img
          src={set.image}
          alt={set.name}
          className="object-contain w-full h-full p-2"
        />
      </div>
      <div className="p-4">
        <h2 className="text-base font-semibold text-gray-800">{set.name}</h2>
        <p className="text-sm text-gray-500">{set.year} • {set.pieces} elementów</p>
        <span className="inline-block text-xs bg-indigo-100 text-indigo-600 px-2 py-1 mt-2 rounded">
          {set.category}
        </span>
        <button
          onClick={handleAddToCollection}
          className="block mt-4 w-full bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 transition"
        >
          ➕ Dodaj do kolekcji
        </button>
      </div>
    </div>
  );
}

export default SetCard;
