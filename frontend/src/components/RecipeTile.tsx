import { categoryClass } from "../utils";
import { Recipe } from "../types";

interface RecipeTileProps {
  recipe: Recipe;
  onClick: (recipe: Recipe) => void;
}

const RecipeTile = ({ recipe, onClick }: RecipeTileProps) => {
  const catClass = categoryClass(recipe.category);

  return (
    <div
      className={`card category-${catClass}`}
      onClick={() => onClick(recipe)}
    >
      <div className="card-accent" />

      <div className="card-header">
        <h3 className="card-name">{recipe.name}</h3>
      </div>

      <div className="ingredients-preview">
        {recipe.ingredients.slice(0, 3).map((ing, i) => (
          <span key={i} className="ingredient-pill">{ing}</span>
        ))}
        {recipe.ingredients.length > 3 && (
          <span className="ingredient-pill muted">+{recipe.ingredients.length - 3} more</span>
        )}
      </div>
    </div>
  );
};

export default RecipeTile;