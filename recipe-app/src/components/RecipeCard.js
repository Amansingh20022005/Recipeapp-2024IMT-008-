import React from 'react';

function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">
      <img src={recipe.image} alt={recipe.name} className="recipe-image" />
      <h3 className="recipe-title">{recipe.name}</h3>
      <p><b>Prep Time:</b> {recipe.prepTimeMinutes} mins</p>
      <p><b>Cook Time:</b> {recipe.cookTimeMinutes} mins</p>
      <p><b>Cuisine:</b> {recipe.cuisine}</p>
      <p><b>Rating:</b> ⭐ {recipe.rating}</p>
    </div>
  );
}

export default RecipeCard;