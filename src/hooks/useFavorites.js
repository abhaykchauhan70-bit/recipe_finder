import { useEffect, useState } from "react";

// Custom hook: keeps favourite recipes and saves them in the browser (localStorage)
export default function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites")) || [];
    } catch {
      return [];
    }
  });

  // Runs every time "favorites" changes -> saves to localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = (id) => favorites.some((f) => f.idMeal === id);

  const toggleFavorite = (recipe) => {
    const small = { idMeal: recipe.idMeal, strMeal: recipe.strMeal, strMealThumb: recipe.strMealThumb };
    setFavorites((current) =>
      current.some((f) => f.idMeal === recipe.idMeal)
        ? current.filter((f) => f.idMeal !== recipe.idMeal)
        : [...current, small]
    );
  };

  return { favorites, isFavorite, toggleFavorite };
}
