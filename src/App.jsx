import React, { useState, useEffect, useRef } from 'react';
import SearchBar from './components/SearchBar';
import RecipeModal from './components/RecipeModal';
import Typewriter from './components/Typewriter';
import anime from 'animejs';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [showFavorites, setShowFavorites] = useState(false);
  
  // Ref for the grid container
  const gridRef = useRef(null);

  const API_URL_NAME = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';
  const API_URL_INGREDIENT = 'https://www.themealdb.com/api/json/v1/1/filter.php?i=';
  const API_URL_LOOKUP = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i=';

  // Initial Load - Random things to populate
  useEffect(() => {
    fetchRecipes("Rice", "name");
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Card Animation Logic
  useEffect(() => {
    if (!loading && gridRef.current) {
        anime.set('.recipe-card', { opacity: 0, scale: 0.9 });
        
        anime({
            targets: '.recipe-card',
            opacity: [0, 1],
            scale: [0.9, 1],
            delay: anime.stagger(100), // Stagger effect
            duration: 800,
            easing: 'easeOutElastic(1, .6)'
        });
    }
  }, [recipes, showFavorites, loading]);

  const fetchRecipes = async (query, type) => {
    setLoading(true);
    setShowFavorites(false);
    try {
      const url = type === 'name' ? API_URL_NAME + query : API_URL_INGREDIENT + query;
      const res = await fetch(url);
      const data = await res.json();
      setRecipes(data.meals || []);
    } catch (error) {
      console.error("Error:", error);
    }
    setLoading(false);
  };

  const getFullRecipeDetails = async (id) => {
    try {
      const res = await fetch(API_URL_LOOKUP + id);
      const data = await res.json();
      setSelectedRecipe(data.meals[0]);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const toggleFavorite = (recipe) => {
    if (favorites.some(fav => fav.idMeal === recipe.idMeal)) {
      setFavorites(favorites.filter(fav => fav.idMeal !== recipe.idMeal));
    } else {
      setFavorites([...favorites, recipe]);
    }
  };

  const displayedRecipes = showFavorites ? favorites : recipes;

  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans selection:bg-emerald-500 selection:text-white relative overflow-x-hidden">
      
      {/* 1. ANIMATED CYBER BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0596691a_1px,transparent_1px),linear-gradient(to_bottom,#0596691a_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        {/* Glow */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-emerald-900/10 to-black"></div>
      </div>

      {/* Header */}
      <header className="border-b border-emerald-900/30 bg-black/60 backdrop-blur-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl sm:text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 animate-pulse">
            CHEF'S.<span className="text-white">HUB</span>_v2.0
          </h1>
          <button 
            onClick={() => setShowFavorites(!showFavorites)}
            className={`px-6 py-2 rounded-sm font-bold text-xs tracking-widest transition border ${
              showFavorites 
              ? 'bg-emerald-600 text-white border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' 
              : 'border-gray-800 text-gray-400 hover:text-cyan-400 hover:border-cyan-500'
            }`}
          >
            {showFavorites ? '← SEARCH_DB' : `SAVED_DATA [${favorites.length}]`}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 relative z-10">
        {!showFavorites && (
          <div className="mb-16 text-center">
            {/* 2. TYPING EFFECT TITLE */}
            <h2 className="text-4xl md:text-6xl font-black mb-6 text-white tracking-tight drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
              <Typewriter text="INITIATE_COOKING_SEQUENCE" className="text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-200 to-cyan-200" />
            </h2>
            <p className="text-cyan-500/70 mb-8 font-mono text-sm tracking-[0.2em] uppercase">
              Global Recipe Database Access Granted
            </p>
            <SearchBar onSearch={fetchRecipes} />
          </div>
        )}

        {showFavorites && (
           <div className="mb-10 text-center">
             <h2 className="text-4xl font-bold text-white mb-2">SAVED_PROTOCOLS</h2>
             <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-emerald-500 to-transparent mx-auto"></div>
           </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-emerald-500 mb-4 shadow-[0_0_20px_rgba(16,185,129,0.5)]"></div>
            <p className="text-emerald-500 font-mono text-sm animate-pulse">FETCHING DATA...</p>
          </div>
        ) : (
          <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayedRecipes.map((recipe) => (
              <div 
                key={recipe.idMeal} 
                className="recipe-card bg-gray-900/50 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-800 hover:border-emerald-500 transition-all duration-300 group hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] relative"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={recipe.strMealThumb} 
                    alt={recipe.strMeal} 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-out grayscale group-hover:grayscale-0"
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                  
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(recipe);
                    }}
                    className="absolute top-3 right-3 bg-black/50 backdrop-blur p-2 rounded-md border border-gray-600 hover:border-emerald-400 hover:text-emerald-400 transition"
                  >
                    {favorites.some(fav => fav.idMeal === recipe.idMeal) ? '★' : '☆'}
                  </button>
                </div>
                
                <div className="p-5">
                    <h3 className="font-bold text-lg text-white truncate mb-4 font-mono tracking-tight">{recipe.strMeal}</h3>
                    
                    <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500 font-mono">ID: {recipe.idMeal}</span>
                        <button 
                            onClick={() => getFullRecipeDetails(recipe.idMeal)}
                            className="px-4 py-1.5 border border-cyan-900 text-cyan-500 hover:bg-cyan-500 hover:text-black hover:shadow-[0_0_15px_rgba(6,182,212,0.6)] text-xs tracking-widest uppercase font-bold transition duration-300"
                        >
                            Open
                        </button>
                    </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Improved Empty State */}
        {!loading && displayedRecipes.length === 0 && (
          <div className="text-center py-20 border border-dashed border-gray-800 rounded-xl bg-gray-900/20">
            <h3 className="text-2xl text-gray-400 font-bold mb-2">ERROR: 404</h3>
            <p className="text-gray-500 font-mono">NO DATA FOUND. TRY A BROADER SEARCH TERM.</p>
            <p className="text-gray-600 text-sm mt-2">(e.g., Instead of "Egg Fried Rice", try "Rice" or "Egg")</p>
          </div>
        )}
      </main>

      {/* Modal */}
      {selectedRecipe && (
        <RecipeModal 
          recipe={selectedRecipe} 
          onClose={() => setSelectedRecipe(null)} 
        />
      )}
    </div>
  );
}

export default App;