
import React, { useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoryFilter from "./components/CategoryFilter";
import RecipeList from "./components/RecipeList";
import RecipeDetails from "./components/RecipeDetails";
import Favorites from "./components/Favorites";
import recipesData from "./data/recipes";
import "./App.css";

function App() {
  const [recipes] = useState(recipesData);
  const [selectedCategory, setSelectedCategory] = useState("All Recipes");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesCategory =
        selectedCategory === "All Recipes" ||
        recipe.category === selectedCategory;

      const matchesSearch =
        recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.category.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [recipes, selectedCategory, searchQuery]);

  const toggleFavorite = (recipeId) => {
    setFavorites((previousFavorites) =>
      previousFavorites.includes(recipeId)
        ? previousFavorites.filter((id) => id !== recipeId)
        : [...previousFavorites, recipeId]
    );
  };

  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />

        <div className="main-content">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <div className="search-container">
            <div className="search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search for your favourite recipes..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")}>✕</button>
              )}
            </div>
            <span className="recipe-count">
              {filteredRecipes.length} recipes found
            </span>
          </div>

          <RecipeList
            recipes={filteredRecipes}
            onViewDetails={setSelectedRecipe}
            onToggleFavorite={toggleFavorite}
            favorites={favorites}
          />

          <Favorites
            recipes={recipes}
            onViewDetails={setSelectedRecipe}
            onToggleFavorite={toggleFavorite}
            favorites={favorites}
          />
        </div>
      </main>

      <footer className="footer">
        <div className="footer-brand">🍲 RecipeHub</div>
        <p>Made with ♥ for everyone who loves good food.</p>
        <span>© 2026 RecipeHub. All rights reserved.</span>
      </footer>

      {selectedRecipe && (
        <RecipeDetails
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
          onToggleFavorite={toggleFavorite}
          isFavorite={favorites.includes(selectedRecipe.id)}
        />
      )}
    </div>
  );
}

export default App;
