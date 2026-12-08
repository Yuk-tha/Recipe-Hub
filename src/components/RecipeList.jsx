
import React from "react";
import RecipeCard from "./RecipeCard";

function RecipeList({
  recipes,
  onViewDetails,
  onToggleFavorite,
  favorites,
}) {
  return (
    <section className="recipe-section" id="recipes">
      <div className="section-heading">
        <div>
          <span className="section-tag">HANDPICKED FOR YOU</span>
          <h2>Explore Delicious Recipes</h2>
        </div>
        <p>Fresh ideas to make every meal special.</p>
      </div>

      {recipes.length > 0 ? (
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onViewDetails={onViewDetails}
              onToggleFavorite={onToggleFavorite}
              isFavorite={favorites.includes(recipe.id)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-recipes">
          <span>🍽️</span>
          <h3>No recipes found</h3>
          <p>Try another search or choose a different category.</p>
        </div>
      )}
    </section>
  );
}

export default RecipeList;
