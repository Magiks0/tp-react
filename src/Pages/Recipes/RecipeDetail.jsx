import {
  ArrowLeftCircle,
  Clock,
  CookingPot,
  Heart,
  Link,
  Share2,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

export default function RecipeDetail() {
  const { id } = useParams();
    const [recipe, setRecipe] = useState({});
    const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://dummyjson.com/recipes/${id}`)
      .then((res) => res.json())
        .then((data) => setRecipe(data));
  }, [id]);

  return (
    <div className="flex flex-col bg-gray-50">
      <div className="relative">
        <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4">
          <div
            onClick={() => {navigate(-1)}}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-200 hover:cursor-pointer"
          >
            <ArrowLeftCircle size={20} className="text-gray-700" />
          </div>
          <div className="flex space-x-2">
            <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-200">
              <Heart size={20} />
            </button>
            <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-200">
              <Share2 size={20} className="text-gray-700" />
            </button>
          </div>
        </div>

        <div className="relative">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-80 object-cover"
          />
        </div>
      </div>

      <div className="flex-1 bg-white rounded-t-3xl -mt-6 relative z-10 overflow-y-auto">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900 flex-1 mr-4">
              {recipe.name}
            </h1>
          </div>
          <div className="flex gap-2">
            {recipe.difficulty} -
            <span className="flex items-center gap-1">
              <UserRound /> {recipe.servings} pers.
            </span>
            -{" "}
            <span className="flex items-center gap-1">
              <Clock />
              {recipe.prepTimeMinutes} min
            </span>
            -
            <span className="flex items-center gap-1">
              <CookingPot />
              {recipe.cookTimeMinutes} min
            </span>
          </div>
          <div>
            <h2 className="font-semibold">Ingredients :</h2>
            <ul>
              {recipe.ingredients?.map((ingredient) => (
                <li>- {ingredient}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-semibold">Instructions :</h2>
            <ul>
              {recipe.instructions?.map((instruction) => (
                <li>- {instruction}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
