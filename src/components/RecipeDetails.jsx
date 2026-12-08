
import React from "react";

function RecipeDetails({ recipe, onClose, onToggleFavorite, isFavorite }) {
  if (!recipe) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="recipe-details-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <img
          src={recipe.image}
          alt={recipe.name}
          className="details-image"
        />

        <div className="details-content">
          <span className="section-tag">{recipe.category}</span>
          <h2>{recipe.name}</h2>
          <p>{recipe.description}</p>

          <div className="details-meta">
            <span>⭐ {recipe.rating} Rating</span>
            <span>◷ {recipe.time}</span>
            <span>👨‍🍳 {recipe.difficulty}</span>
          </div>

          <button
            className="details-favorite"
            onClick={() => onToggleFavorite(recipe.id)}
          >
            {isFavorite ? "♥ Remove Favorite" : "♡ Add to Favorites"}
          </button>

          <div className="details-columns">
            <div>
              <h3>Ingredients</h3>
              <ul>
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3>Instructions</h3>
              <ol>
                {recipe.instructions.map((instruction, index) => (
                  <li key={index}>{instruction}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetails;
