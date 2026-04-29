import { useState, useEffect } from "react";
import "./App.css";
import RecipeTile, { Recipe } from "./components/RecipeTile";
import RecipeModal from "./components/RecipeModal";
import { categoryClass } from "./utils";

const CATEGORIES: string[] = ["All", "Vegetable", "Seafood", "Meat", "Surf & Turf", "Monster", "Snacks", "Dessert"];

export default function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");
  const [selected, setSelected] = useState<Recipe | null>(null);
  const [filter, setFilter] = useState<string>("All");

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/recipes`)
      .then(res => res.json())
      .then((data: Recipe[]) => {
        setRecipes(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        console.error(err);
        setError("Failed to load recipes. Is the Flask server running?");
        setLoading(false);
      });
  }, []);

  const filtered: Recipe[] = recipes.filter(r =>
    (filter === "All" || r.category === filter) &&
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <h1 className="header-title">Hyrule Recipe Book</h1>
        <p className="header-count">
          {loading ? "Loading..." : `${recipes.length} recipes discovered`}
        </p>
      </header>

      <main className="main">
        <div className="controls">
          <input
            className="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search recipes..."
          />
          <div className="filters">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${filter === cat ? `active category-${categoryClass(cat)}` : ""}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading && <p className="empty">Loading recipes...</p>}
        {error && <p className="empty">{error}</p>}
        {!loading && !error && filtered.length === 0 && (
          <p className="empty">No recipes found...</p>
        )}
        {!loading && !error && filtered.length > 0 && (
          <div className="grid">
            {filtered.map(recipe => (
              <RecipeTile key={recipe.id} recipe={recipe} onClick={setSelected} />
            ))}
          </div>
        )}
      </main>

      <RecipeModal recipe={selected} onClose={() => setSelected(null)} />
    </div>
  );
}