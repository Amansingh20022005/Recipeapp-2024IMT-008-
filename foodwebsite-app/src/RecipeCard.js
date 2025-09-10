


import './RecipeCard.css';

function RecipeCard({ recipe }) {
  return (
 <div className="card">
  <div className="card-body">
    <h2>{recipe.title}</h2>
    <img src={recipe.image} alt={recipe.title} />
    <p>{recipe.description}</p>
  </div>
</div>
  );
}

export default RecipeCard;
