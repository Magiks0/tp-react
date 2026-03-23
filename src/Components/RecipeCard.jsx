import { Clock, Flame } from "lucide-react";
import { useNavigate } from "react-router";

export default function RecipeCard({ recipe }) {
    const navigate = useNavigate();
    return (
      <div className="rounded-xl flex flex-col p-3 h-96 w-64 hover:bg-gray-50 hover:cursor-pointer gap-3" onClick={() => { navigate(`/recipes/${recipe.id}`) }}>
        <div className="h-[85%]">
          <img
            src={recipe.image}
            alt="recipe_image"
            className="rounded-xl h-full w-full object-cover"
          />
        </div>
        <div>
          <p>{recipe.name}</p>
          <div className="text-gray-400 flex">
            {recipe.difficulty} -{" "}
            <span className="flex items-center px-2 gap-1">
              <Clock className="size-4"/> {recipe.prepTimeMinutes} min
            </span>
          </div>
        </div>
      </div>
    );
}