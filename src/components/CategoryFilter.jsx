
import React from "react";

const categories = [
  { name: "All Recipes", icon: "🍽️" },
  { name: "Breakfast", icon: "🍳" },
  { name: "Lunch", icon: "🍱" },
  { name: "Dinner", icon: "🍝" },
  { name: "Desserts", icon: "🍰" },
  { name: "Drinks", icon: "🥤" },
  { name: "Healthy", icon: "🥗" },
];

function CategoryFilter({ selectedCategory, onCategoryChange }) {
  return (
    <section className="category-section">
      <div className="section-heading">
        <div>
          <span className="section-tag">EXPLORE BY TASTE</span>
          <h2>Find Your Favourite</h2>
        </div>
        <p>Choose a category to discover something delicious.</p>
      </div>

      <div className="category-list">
        {categories.map((category) => (
          <button
            key={category.name}
            className={`category-button ${
              selectedCategory === category.name ? "selected" : ""
            }`}
            onClick={() => onCategoryChange(category.name)}
          >
            <span>{category.icon}</span>
            {category.name}
          </button>
        ))}
      </div>
    </section>
  );
}

export default CategoryFilter;
