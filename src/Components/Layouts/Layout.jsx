import { Link, Outlet, useNavigate } from "react-router";
import AutoComplete from "../AutoComplete";
import { useEffect, useState } from "react";

export default function Layout() {
  const [recipes, setRecipes] = useState([]);
  const navigate = useNavigate();

   useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => setRecipes(data.recipes));
   }, []);
  
  const redirectToElement = (item) => {
    if (Object.keys(item).includes('cuisine')) {
      navigate(`recipes/${item.id}`)
    }
  }
  
    return (
      <>
        <header className="bg-black h-18 flex items-center px-6 -mt-24 fixed rounded-b-4xl text-white w-full">
          <nav className="w-1/3">
            <ul className="flex gap-6">
              <Link to={"/recipes"}>
                <li className="hover:cursor-pointer">Recettes</li>
              </Link>
            </ul>
          </nav>
          <div className="flex justify-center gap-3 items-center text-2xl p-2 hover:cursor-pointer w-1/3">
            <Link to={"/"}>
              <h1 className="page-title text-3xl">marmittou</h1>
            </Link>
          </div>
          <div className="w-1/3 flex justify-end items-center">
            <AutoComplete data={recipes} redirectElement={(item) => redirectToElement(item)}/>
          </div>
        </header>
        <main className="mt-24">
          <Outlet />
        </main>
        <footer></footer>
      </>
    );
}