import { BrowserRouter, Route, Routes } from "react-router"
import Layout from "./Components/Layouts/Layout"
import Recipes from "./Pages/Recipes/Recipes";
import Home from "./Pages/Home";
import RecipeDetail from "./Pages/Recipes/RecipeDetail";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipes/:id" element={<RecipeDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
