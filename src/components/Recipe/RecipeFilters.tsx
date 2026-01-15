// RecipeFilters.tsx
import { useState, useEffect } from 'react';
import { TextInput, Select, Group, Box } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';

type RecipeSearchParams = {
  search: string;
  category: string;
  country: string;
};

type RecipeFiltersProps = {
  onSearch: (params: RecipeSearchParams) => void;
  allCategories: string[];
  allCountries: string[];
  filters: RecipeSearchParams;
};

export function RecipeFilters({ onSearch, allCategories, allCountries, filters }: RecipeFiltersProps) {
  const [search, setSearch] = useState(filters.search);
  const [category, setCategory] = useState(filters.category);
  const [country, setCountry] = useState(filters.country);

  // Synchroniser local state quand props.filters change (ex : au chargement)
  useEffect(() => {
    setSearch(filters.search);
    setCategory(filters.category);
    setCountry(filters.country);
  }, [filters]);

  // Debounce + update parent on change
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearch({ search, category, country });
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [search, category, country, onSearch]);

  // Gérer la touche Entrée pour forcer la recherche immédiatement
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      onSearch({ search, category, country });
    }
  };

  const categoryOptions = [
    { value: '', label: 'Toutes les catégories' },
    ...allCategories.map(cat => ({ value: cat, label: cat })),
  ];

  const countryOptions = [
    { value: '', label: 'Tous les pays' },
    ...allCountries.map(c => ({ value: c, label: c })),
  ];

  return (
    <Box mb="lg">
      <Group grow>
        <TextInput
          placeholder="Rechercher une recette..."
          leftSection={<IconSearch size={16} />}
          value={search}
          onChange={e => setSearch(e.currentTarget.value)}
          onKeyDown={handleKeyDown}
        />

        <Select
          placeholder="Filtrer par catégorie"
          data={categoryOptions}
          value={category}
          onChange={value => setCategory(value ?? '')}
          clearable
        />
        <Select
          placeholder="Filtrer par pays"
          data={countryOptions}
          value={country}
          onChange={value => setCountry(value ?? '')}
          clearable
        />
      </Group>
    </Box>
  );
}
