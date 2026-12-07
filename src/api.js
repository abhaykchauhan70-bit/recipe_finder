// All API calls are in this one file. TheMealDB is free and needs NO API key.
const BASE = "https://www.themealdb.com/api/json/v1/1";

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Network error. Please try again.");
  return res.json();
}

// Search recipes by name. API returns { meals: null } when nothing is found.
export async function searchRecipes(name) {
  const data = await getJson(`${BASE}/search.php?s=${encodeURIComponent(name)}`);
  return data.meals || [];
}

// Get the list of categories (Beef, Chicken, Dessert ...)
export async function getCategories() {
  const data = await getJson(`${BASE}/categories.php`);
  return data.categories || [];
}

// Get recipes of one category (returns only id, name, image)
export async function getByCategory(category) {
  const data = await getJson(`${BASE}/filter.php?c=${encodeURIComponent(category)}`);
  return data.meals || [];
}

// Get the full details of one recipe by its id
export async function getRecipeById(id) {
  const data = await getJson(`${BASE}/lookup.php?i=${id}`);
  return data.meals ? data.meals[0] : null;
}
