// RecipesList.tsx
// import { Loader } from '@mantine/core';
import { useEffect, useState } from 'react';
import { recipeService } from '../../api/services/recipe.service';
import { CardRecipe } from '../CardRecipe/CardRecipe';
import { RecipeResponseDTO } from '../../api/types/Recipe.types';
import { SimpleGrid } from '@mantine/core';
import classes from './Recipe.module.css';

export function RecipesList() {
    const [recipes, setRecipes] = useState<RecipeResponseDTO[]>([]);
    const [loading, setLoading] = useState(true);
    const [, setError] = useState<string | null>(null);
    const baseUrl = import.meta.env.VITE_BASE_URL;
    


    useEffect(() => {
      const fetchRecipes = async () => {
        try {
          setLoading(true);
          const data = await recipeService.getAllRecipes();
          console.log("🚀 Recettes récupérées :", data);
          const sorted = data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          setRecipes(sorted.slice(0, 6)); // Limite à 6 recettes
        } catch (err) {
          console.error(err);
          setError("Erreur de chargement des utilisateurs");
        } finally {
          setLoading(false);
        }
      };
      fetchRecipes();
    }, []);


  if (loading) return <p>Chargement...</p>;

  return (
    <>
      <SimpleGrid className={classes.simpleGrid}>
        {recipes.map((recipe) => {
          const imageUrl = `${baseUrl}${recipe.mediaRecipes?.[0]?.cloudPath}` || 'https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-7.png';


        
          return (
          
            <CardRecipe
              key={recipe.id}
              title={recipe.name}
              image={imageUrl}
              categories={recipe.categories}
              country={recipe.country}
              author={{
                name: recipe.user?.username ?? 'Inconnu',
                avatar: recipe.user?.cloudPathPhoto ? `${baseUrl}${recipe.user?.cloudPathPhoto}` : '/placeholder.jpg',
                link: `/user/${recipe.user?.id}`, // ou /user/${id} si tu rajoutes cette info
              }}
              postedAt={recipe.createdAt} // à remplacer plus tard si tu ajoutes createdAt
              rating={recipe.averageRating} // à remplacer par averageRating si dispo
              ratingCount={recipe.ratingCount} // temporaire
            />
          );
        })}
      </SimpleGrid>
    </>
  );
}