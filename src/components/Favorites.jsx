
import React from "react";
import RecipeCard from "./RecipeCard";

function Favorites({ recipes, onViewDetails, onToggleFavorite, favorites }) {
  const favoriteRecipes = recipes.filter((recipe) =>
    favorites.includes(recipe.id)
  );

  return (
    <section className="favorites-section" id="favorites">
      <div className="section-heading">
        <div>
          <span className="section-tag">YOUR PERSONAL COLLECTION</span>
          <h2>My Favorite Recipes ♥</h2>
        </div>
        <p>All your loved recipes, together in one place.</p>
      </div>

      {favoriteRecipes.length > 0 ? (
        <div className="recipe-grid">
          {favoriteRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onViewDetails={onViewDetails}
              onToggleFavorite={onToggleFavorite}
              isFavorite={true}
            />
          ))}
        </div>
      ) : (
        <div className="empty-recipes">
          <span>♡</span>
          <h3>No favorites yet!</h3>
          <p>Tap the heart on any recipe to save it here.</p>
        </div>
      )}
    </section>
  );
}

export default Favorites;
