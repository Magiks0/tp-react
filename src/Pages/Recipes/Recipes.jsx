import { useEffect, useState } from "react";
import RecipeCard from "../../Components/RecipeCard";

export default function Recipes() {
    const [recipes, setRecipes] = useState([]);

    useEffect(() => {
      fetch("https://dummyjson.com/recipes")
        .then((res) => res.json())
        .then((data) => setRecipes(data.recipes));
    }, []);

    return (
      <section>
        <div className="recipes-container flex justify-center gap-3 flex-wrap">
          {recipes.map((recipe) => (
            <RecipeCard recipe={recipe} />
          ))}
        </div>
      </section>
    );
}
