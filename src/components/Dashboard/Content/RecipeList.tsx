import { useEffect, useState } from 'react';
import {
    Table,
    TextInput,
    Group,
    ActionIcon,
    Loader,
    Notification,
    Button,
    Modal,
    Text,
    Accordion,
    Image,
  } from '@mantine/core';
import { IconPencil, IconTrash, IconCheck, IconX } from '@tabler/icons-react';
import { recipeService } from '../../../api/services/recipe.service';
import { RecipeResponseDTO } from '../../../api/types/Recipe.types';

export function RecipeList() {
  const [recipes, setRecipes] = useState<RecipeResponseDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ message: string; color?: string } | null>(null);

  const [selectedRecipe, setSelectedRecipe] = useState<RecipeResponseDTO | null>(null);
  const [recipeModalOpened, setRecipeModalOpened] = useState(false);

  const baseUrl = import.meta.env.VITE_BASE_URL;


  const loadData = async () => {
    try {
      setLoading(true);
      const data = await recipeService.getAllRecipesIncludingInactive();
      setRecipes(data);
    } catch (err) {
      console.error(err);
      setError('Erreur de chargement des recettes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer cette recette ?')) return;
    try {
      await recipeService.deleteRecipe(id);
      setRecipes((prev) => prev.filter((r) => r.id !== id));
      setNotification({ message: 'Recette supprimée', color: 'green' });
    } catch (err) {
      console.error(err);
      setNotification({ message: 'Erreur lors de la suppression', color: 'red' });
    }
  };

  const handleToggleActive = async (id: number, isActive: boolean) => {
    try {
      const updated = await recipeService.setRecipeIsActive(id, !isActive);
      setRecipes((prev) => prev.map((r) => (r.id === id ? updated : r)));
      setNotification({ message: `Recette ${!isActive ? 'activée' : 'désactivée'}`, color: 'green' });
    } catch (err) {
      console.error(err);
      setNotification({ message: 'Erreur lors de la modification', color: 'red' });
    }
  };

  const filtered = recipes.filter(
    (recipe) =>
        recipe.name.toLowerCase().includes(search.toLowerCase()) ||
        recipe.user?.username.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>

      <Group mb="md" justify="space-between">
        <TextInput
          placeholder="Rechercher une recette"
          value={search}
          onChange={(e) => setSearch(e.currentTarget.value)}
          style={{ flex: 1, maxWidth: 300 }}
        />
      </Group>
      {notification && (
        <Notification color={notification.color} onClose={() => setNotification(null)} mb="md">
          {notification.message}
        </Notification>
      )}
  
      {loading ? (
        <Loader />
      ) : error ? (
        <Notification color="red">{error}</Notification>
      ) : (
        <Table.ScrollContainer minWidth={800}>
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Nom</Table.Th>
                <Table.Th>Description</Table.Th>
                <Table.Th>Catégories</Table.Th>
                <Table.Th>Utilisateur</Table.Th>
                <Table.Th>Actif</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
  
            <Table.Tbody>
              {filtered.length === 0 ? (
                <Table.Tr>
                  <Table.Td colSpan={6}>
                    <em>Aucune recette trouvée.</em>
                  </Table.Td>
                </Table.Tr>
              ) : (
                filtered.map((r) => (
                  <Table.Tr key={r.id}>
                    <Table.Td>{r.name || '-'}</Table.Td>
                    <Table.Td>{r.description || '-'}</Table.Td>
                    <Table.Td>{r.categories?.join(', ') || '-'}</Table.Td>
                    <Table.Td>{r.user?.username || '-'}</Table.Td>
                    <Table.Td>
                      <ActionIcon
                        color={r.isActive ? 'green' : 'red'}
                        onClick={() => {
                          if (r.isActive !== undefined) {
                            handleToggleActive(r.id, r.isActive);
                          }
                        }}
                      >
                        {r.isActive ? <IconCheck /> : <IconX />}
                      </ActionIcon>
                    </Table.Td>
                    <Table.Td>
                      <Group gap={0}>
                        <Button
                          variant="light"
                          mr={10}
                          onClick={() => {
                            setSelectedRecipe(r);
                            setRecipeModalOpened(true);
                          }}
                        >
                          Voir plus
                        </Button>
                        <ActionIcon
                          variant="subtle"
                          color="gray"
                          onClick={() => console.log('Modifier', r.id)}
                        >
                          <IconPencil size={16} />
                        </ActionIcon>
                        <ActionIcon
                          variant="subtle"
                          color="red"
                          onClick={() => handleDelete(r.id)}
                        >
                          <IconTrash size={16} />
                        </ActionIcon>
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                ))
              )}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      )}
      <Modal
        opened={recipeModalOpened}
        onClose={() => setRecipeModalOpened(false)}
        title={selectedRecipe?.name || 'Recette'}
        size="xl"
      >
        {selectedRecipe && (
          <>

            <Text fw={500}>Nom</Text>
            <Text mb="sm">{selectedRecipe.name || '-'}</Text>

            <Text fw={500}>Utilisateur</Text>
            <Text mb="sm">{selectedRecipe.user?.username || '-'}</Text>

            <Text>Image</Text>
            <Image src={selectedRecipe?.mediaRecipes[0]?.cloudPath ? `${baseUrl}${selectedRecipe?.mediaRecipes[0]?.cloudPath}`  : ''} alt={selectedRecipe.name} />

            <Text fw={500}>Description</Text>
            <Text mb="sm">{selectedRecipe.description || '-'}</Text>

            <Text fw={500}>Catégories</Text>
            <Text mb="sm">{selectedRecipe.categories?.join(', ') || '-'}</Text>

            <Text fw={500}>Pour</Text>
            <Text mb="sm">{selectedRecipe.quantityPortion} personnes</Text>

            <Text fw={500}>Temps total</Text>
            <Text mb="sm">{selectedRecipe.cookingTime} minutes ({selectedRecipe.preparationTime} min de préparation)</Text>

            <Accordion variant="separated" mt="md" radius="md">
              {selectedRecipe.steps.map((step) => (
                <Accordion.Item key={step.id} value={step.name}>
                  <Accordion.Control>{step.name}</Accordion.Control>
                  <Accordion.Panel>{step.description}</Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
          </>
        )}
      </Modal>
    </>
  );
  
}
