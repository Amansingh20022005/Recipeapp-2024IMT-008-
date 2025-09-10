import { useEffect,useState } from "react";
import ReceipeCard from "../components/RecipeCard";
import "./home.css";

function Home() {
    const [receips,setReceipes] = useState([]);

    useEffect(()=>{
        fetch("https://dummyjson.com/recipes?limit=110&skip=0")
        .then(res => res.json())
        .then(data => setReceipes(data.recipes))
    },[])

    return(
        <div className="home">
            <h1>Recipe List</h1>
            <div className="card-grid">
                {receips.map(recipe => (
                    <ReceipeCard key={recipe.id} recipe={recipe} />
                ))}
            </div>
        </div>
    )
}

export default Home;
