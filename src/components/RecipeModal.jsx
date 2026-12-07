import { useEffect, useState } from "react";
import { getRecipeById } from "../api";

// Popup with full details. It loads the recipe by id when it opens.
export default function RecipeModal({ id, onClose }) {
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getRecipeById(id).then(setRecipe).catch((e) => setError(e.message));
  }, [id]);

  // The API gives strIngredient1..20 and strMeasure1..20, so we collect them in a loop
  const ingredients = [];
  if (recipe) {
    for (let i = 1; i <= 20; i++) {
      const name = recipe[`strIngredient${i}`];
      if (name && name.trim()) ingredients.push(`${recipe[`strMeasure${i}`] || ""} ${name}`.trim());
    }
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose}>✕</button>
        {error && <p className="message error">{error}</p>}
        {!recipe && !error && <p className="message">Loading...</p>}
        {recipe && (
          <>
            <img src={recipe.strMealThumb} alt={recipe.strMeal} />
            <h2>{recipe.strMeal}</h2>
            <p className="muted">{recipe.strCategory} · {recipe.strArea}</p>
            <h3>Ingredients</h3>
            <ul>{ingredients.map((item, i) => <li key={i}>{item}</li>)}</ul>
            <h3>Instructions</h3>
            <p className="instructions">{recipe.strInstructions}</p>
            {recipe.strYoutube && <a className="btn link" href={recipe.strYoutube} target="_blank" rel="noreferrer">Watch on YouTube</a>}
          </>
        )}
      </div>
    </div>
  );
}
