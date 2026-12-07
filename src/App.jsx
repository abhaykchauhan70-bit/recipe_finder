import { useEffect, useState } from "react";
import { searchRecipes, getCategories, getByCategory } from "./api";
import useFavorites from "./hooks/useFavorites";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import RecipeCard from "./components/RecipeCard";
import RecipeModal from "./components/RecipeModal";

export default function App() {
  const [recipes, setRecipes] = useState([]);       // list shown as cards
  const [categories, setCategories] = useState([]); // category buttons
  const [activeCategory, setActiveCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null); // recipe opened in popup
  const [showFavorites, setShowFavorites] = useState(false);
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  // Helper: run any API request with loading + error handling
  const load = async (request) => {
    setLoading(true);
    setError("");
    try {
      setRecipes(await request());
    } catch (err) {
      setError(err.message);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // Runs once when the page opens: load categories and some default recipes
  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
    load(() => searchRecipes("chicken"));
  }, []);

  const handleSearch = (text) => {
    setActiveCategory("");
    setShowFavorites(false);
    load(() => searchRecipes(text));
  };

  const handleCategory = (name) => {
    setShowFavorites(false);
    setActiveCategory(name);
    load(() => getByCategory(name));
  };

  const list = showFavorites ? favorites : recipes;

  return (
    <div className="container">
      <header className="header">
        <h1>🍳 Recipe Finder</h1>
        <button className={showFavorites ? "fav-btn active" : "fav-btn"} onClick={() => setShowFavorites(!showFavorites)}>
          ❤ Favourites ({favorites.length})
        </button>
      </header>

      <SearchBar onSearch={handleSearch} />
      <CategoryFilter categories={categories} active={activeCategory} onSelect={handleCategory} />

      {loading && <p className="message">Loading recipes...</p>}
      {error && <p className="message error">{error}</p>}
      {!loading && !error && list.length === 0 && (
        <p className="message">{showFavorites ? "No favourites yet. Click the heart on a recipe." : "No recipes found. Try another name."}</p>
      )}

      <div className="grid">
        {list.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            recipe={recipe}
            favorite={isFavorite(recipe.idMeal)}
            onToggleFavorite={() => toggleFavorite(recipe)}
            onOpen={() => setSelectedId(recipe.idMeal)}
          />
        ))}
      </div>

      {selectedId && <RecipeModal id={selectedId} onClose={() => setSelectedId(null)} />}
    </div>
  );
}
