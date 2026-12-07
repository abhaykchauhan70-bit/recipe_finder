# Recipe Finder (React + Vite)

Search recipes, filter by category, view full ingredients/instructions and save favourites.
Uses the free **TheMealDB** API - no API key needed.

## Features
- Search recipes by name (API call with `fetch`)
- Category filter buttons
- Recipe cards, and a popup with ingredients + instructions + YouTube link
- Favourites saved in `localStorage` (they stay after refresh)
- Loading and error messages

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Structure
```
src/
  main.jsx                 entry point
  App.jsx                  main state + page layout
  api.js                   all API calls
  hooks/useFavorites.js    custom hook for favourites + localStorage
  components/
    SearchBar.jsx          search form
    CategoryFilter.jsx     category buttons
    RecipeCard.jsx         one recipe card
    RecipeModal.jsx        details popup (loads by id)
  styles.css
```

## Deploy on Render (free Static Site)
1. Push to GitHub.
2. Render > New > Static Site > connect the repo.
3. Build command: `npm install && npm run build`
4. Publish directory: `dist`

## Viva notes
- **fetch + async/await**: gets data from the API (`api.js`).
- **useState**: recipes, categories, loading, error, selectedId.
- **useEffect**: loads categories and default recipes when the page opens; the modal loads details when it opens.
- **Props**: data and functions passed from App to child components.
- **map() + key**: renders the list of cards.
- **Conditional rendering**: Loading / Error / No results / Modal.
- **Custom hook**: `useFavorites` reuses logic and saves to localStorage.
- **Error handling**: try / catch / finally in `load()`.
