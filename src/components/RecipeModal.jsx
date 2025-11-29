import React, { useEffect, useRef } from 'react';
import { getIngredients } from '../utils';
import anime from 'animejs';

const RecipeModal = ({ recipe, onClose }) => {
  const modalRef = useRef(null);

  useEffect(() => {
    if (recipe) {
      anime({
        targets: modalRef.current,
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 400,
        easing: 'easeOutExpo'
      });
    }
  }, [recipe]);

  if (!recipe) return null;
  const ingredients = getIngredients(recipe);

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex justify-center items-center p-4 backdrop-blur-sm">
      <div 
        ref={modalRef}
        className="bg-gray-900 border border-emerald-500/30 rounded-xl shadow-[0_0_30px_rgba(16,185,129,0.1)] max-w-4xl w-full max-h-[90vh] overflow-y-auto relative text-gray-100"
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 bg-gray-800 text-white hover:bg-red-500 hover:text-white rounded-full w-10 h-10 flex items-center justify-center font-bold transition-colors z-10 border border-gray-700"
        >
          ✕
        </button>

        <div className="relative h-72">
            <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-full h-full object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
            <h2 className="absolute bottom-4 left-6 text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-md">
                {recipe.strMeal}
            </h2>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="flex gap-4">
            <span className="bg-emerald-900/50 text-emerald-400 border border-emerald-500/50 px-3 py-1 rounded text-xs font-mono tracking-widest uppercase">
              {recipe.strCategory}
            </span>
            <span className="bg-cyan-900/50 text-cyan-400 border border-cyan-500/50 px-3 py-1 rounded text-xs font-mono tracking-widest uppercase">
              {recipe.strArea}
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-emerald-400 border-b border-gray-800 pb-2">INGREDIENTS</h3>
              <ul className="space-y-2 text-gray-300 font-mono text-sm">
                {ingredients.map((ing, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                    {ing}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-cyan-400 border-b border-gray-800 pb-2">INSTRUCTIONS</h3>
              <p className="text-gray-300 whitespace-pre-line leading-relaxed font-light">
                {recipe.strInstructions}
              </p>
            </div>
          </div>
          
          {recipe.strYoutube && (
            <div className="pt-4 border-t border-gray-800">
              <a href={recipe.strYoutube} target="_blank" rel="noreferrer" className="inline-block bg-red-700 hover:bg-red-600 text-white px-6 py-2 rounded shadow-lg transition font-bold tracking-wider text-sm">
                ► WATCH TUTORIAL
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;