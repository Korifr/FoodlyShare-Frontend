// AllRecipesList.tsx
import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { recipeService } from '../../api/services/Recipe.service';
import { CardRecipe } from '../CardRecipe/CardRecipe';
import { RecipeResponseDTO } from '../../api/types/Recipe.types';
import { Box, Pagination, SimpleGrid } from '@mantine/core';
import classes from './Recipe.module.css';
import { RecipeFilters } from './RecipeFilters';

type RecipeSearchParams = {
  search: string;
  category: string;
  country: string;
};

export function AllRecipesList() {
  const [recipes, setRecipes] = useState<RecipeResponseDTO[]>([]);
  const [filteredRecipes, setFilteredRecipes] = useState<RecipeResponseDTO[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const recipesPerPage = 9;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const [allCategories, setAllCategories] = useState<string[]>([]);
  const [allCountries, setAllCountries] = useState<string[]>([]);

  const navigate = useNavigate();
  const location = useLocation();

  const [filters, setFilters] = useState<RecipeSearchParams>({
    search: '',
    category: '',
    country: '',
  });

  // Charger les recettes au démarrage
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        const data = await recipeService.getAllRecipes();
        const sorted = data.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        setRecipes(sorted);
        setFilteredRecipes(sorted);

        const uniqueCategories = Array.from(new Set(sorted.flatMap(r => r.categories)));
        const uniqueCountries = Array.from(new Set(sorted.flatMap(r => r.country)));

        setAllCategories(uniqueCategories);
        setAllCountries(uniqueCountries);
      } catch (error) {
        setError('Erreur de chargement des recettes');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  // Au chargement ou changement d'URL, on initialise les filtres depuis les query params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setFilters({
      search: params.get('search') || '',
      category: params.get('category') || '',
      country: params.get('country') || '',
    });
    setCurrentPage(1);
  }, [location.search]);

  // Quand filters changent, on met à jour l’URL
  useEffect(() => {
    const params = new URLSearchParams();

    if (filters.search) params.set('search', filters.search);
    if (filters.category) params.set('category', filters.category);
    if (filters.country) params.set('country', filters.country);

    navigate({ pathname: location.pathname, search: params.toString() }, { replace: true });

    // Filtrer les recettes avec les filtres actuels
    const filtered = recipes.filter(r => {
      const matchesSearch = r.name.toLowerCase().includes(filters.search.toLowerCase());
      const matchesCategory = filters.category ? r.categories.includes(filters.category) : true;
      const matchesCountry = filters.country ? r.country.includes(filters.country) : true;
      return matchesSearch && matchesCategory && matchesCountry;
    });
    setFilteredRecipes(filtered);
    setCurrentPage(1);

  }, [filters, navigate, location.pathname, recipes]);

  const startIndex = (currentPage - 1) * recipesPerPage;
  const currentRecipes = filteredRecipes.slice(startIndex, startIndex + recipesPerPage);
  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <RecipeFilters
        onSearch={(newFilters) => setFilters(newFilters)}
        allCategories={allCategories}
        allCountries={allCountries}
        filters={filters} 
      />

      <SimpleGrid className={classes.simpleGrid}>
        {currentRecipes.map(recipe => {
          const imageUrl = `${baseUrl}${recipe.mediaRecipes?.[0]?.cloudPath}` || 'public/img/istockphoto-883982336-612x612.jpg';

          return (
            <CardRecipe
              key={recipe.id}
              title={recipe.name}
              image={imageUrl}
              categories={recipe.categories}
              country={recipe.country}
              author={{
                name: recipe.user?.username ?? 'Inconnu',
                avatar: recipe.user?.photo ?? '/placeholder.jpg',
                link: `/user/${recipe.user?.id}`,
              }}
              postedAt={recipe.createdAt}
              rating={recipe.averageRating}
              ratingCount={recipe.ratingCount}
            />
          );
        })}
      </SimpleGrid>

      <Box mt="md" style={{ display: 'flex', justifyContent: 'center' }}>
        <Pagination total={totalPages} value={currentPage} onChange={setCurrentPage} radius="md" color='orange' />
      </Box>
    </>
  );
}
