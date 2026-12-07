export default function RecipeCard({ recipe, favorite, onToggleFavorite, onOpen }) {
  return (
    <article className="card">
      <img src={recipe.strMealThumb} alt={recipe.strMeal} onClick={onOpen} />
      <div className="card-body">
        <h3 onClick={onOpen}>{recipe.strMeal}</h3>
        {/* Category and area are only present in search results, not in category lists */}
        {recipe.strCategory && <p className="muted">{recipe.strCategory} · {recipe.strArea}</p>}
        <div className="card-actions">
          <button className="btn" onClick={onOpen}>View recipe</button>
          <button className={favorite ? "heart on" : "heart"} onClick={onToggleFavorite} title="Add to favourites">
            {favorite ? "❤" : "♡"}
          </button>
        </div>
      </div>
    </article>
  );
}
