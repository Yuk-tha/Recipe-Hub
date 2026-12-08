
import React from "react";

function RecipeCard({ recipe, onViewDetails, onToggleFavorite, isFavorite }) {
  return (
    <article className="recipe-card">
      <div className="recipe-image-wrapper">
        <img src={recipe.image} alt={recipe.name} className="recipe-image" />

        <span className="recipe-category">{recipe.category}</span>

        <button
          className={`favorite-button ${isFavorite ? "favorited" : ""}`}
          onClick={() => onToggleFavorite(recipe.id)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="recipe-card-content">
        <div className="recipe-rating">
          <span>★</span> {recipe.rating}
          <span className="recipe-time">◷ {recipe.time}</span>
        </div>

        <h3>{recipe.name}</h3>
        <p>{recipe.description}</p>

        <div className="recipe-card-footer">
          <span>👨‍🍳 {recipe.difficulty}</span>
          <button onClick={() => onViewDetails(recipe)}>
            View Recipe →
          </button>
        </div>
      </div>
    </article>
  );
}

export default RecipeCard;
