import { categoryClass } from "../utils";
import { Recipe } from "../types";

interface RecipeModalProps {
  recipe: Recipe | null;
  onClose: () => void;
}

const RecipeModal = ({ recipe, onClose }: RecipeModalProps) => {
  if (!recipe) return null;
  const catClass = categoryClass(recipe.category);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className={`modal category-${catClass}`}
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-top-line" />

        <div className="modal-header">
          <h2 className="modal-title">{recipe.name}</h2>
          <button className="modal-close" onClick={onClose}>x</button>
        </div>

        <div>
          <p className="modal-section-label">Ingredients</p>
          <div className="ingredients">
            {recipe.ingredients.length > 0
              ? recipe.ingredients.map((ing, i) => (
                  <span key={i} className="ingredient">{ing}</span>
                ))
              : <span className="modal-no-hearts">Any ingredients</span>
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;