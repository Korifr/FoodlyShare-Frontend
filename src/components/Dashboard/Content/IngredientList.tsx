import { useEffect, useState } from 'react';
import {
  Table,
  Button,
  Modal,
  TextInput,
  Group,
  ActionIcon,
  Loader,
  Notification,
  Switch,
  MultiSelect
} from '@mantine/core';
import { IconPlus, IconPencil, IconTrash } from '@tabler/icons-react';
import { useForm } from '@mantine/form';
import { ingredientService } from '../../../api/services/Ingredient.service';
import { measuringUnitService } from '../../../api/services/MeasuringUnit.service';
import { CreateIngredientDTO, IngredientResponseDTO } from '../../../api/types/Ingredient.types';

export function IngredientList() {
  const [ingredients, setIngredients] = useState<IngredientResponseDTO[]>([]);
  const [editingIngredient, setEditingIngredient] = useState<IngredientResponseDTO | null>(null);
  const [units, setUnits] = useState<{ id: number; name: string }[]>([]);
  const [search, setSearch] = useState('');
  const [modalOpened, setModalOpened] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ message: string; color?: string } | null>(null);
  const [createAnother, setCreateAnother] = useState(false);

  // Formulaire Mantine
  const form = useForm<CreateIngredientDTO>({
    initialValues: { name: '', description: '', measuringUnitId: [] },
    validate: {
      name: (value) => (value.length < 2 ? 'Le nom doit faire au moins 2 caractères' : null),
      description: (value) => (value.length < 2 ? 'La description doit faire au moins 2 caractères' : null),
      measuringUnitId: (value) => (value.length < 1 ? 'Veuillez choisir au moins une unité de mesure' : null),
    },
  });

  // Charger les ingrédients et unités au montage
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [ingredientsData, unitsData] = await Promise.all([
          ingredientService.getAllIngredients(),
          measuringUnitService.getAllMeasuringUnits(),
        ]);
        setIngredients(ingredientsData);
        setUnits(unitsData);
      } catch (err) {
        console.error(err);
        setError("Erreur de chargement des ingrédients");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Handler création
  const handleSubmit = async (values: CreateIngredientDTO) => {
    try {
if (editingIngredient) {
        // Mode édition
        await ingredientService.updateIngredient(editingIngredient.id, values);
        setIngredients((prev) =>
          prev.map((cat) =>
            cat.id === editingIngredient.id ? { ...cat, ...values } : cat
          )
        );
        setNotification({ message: 'Ingrédient modifiée avec succès !', color: 'green' });
      } else {
        // Mode création

      const payload = {
        ...values,
        measuringUnitId: values.measuringUnitId.map(Number), // conversion en nombres
      };

      const newIngredient = await ingredientService.createIngredient(payload);
      setIngredients((prev) => [...prev, newIngredient]);
      form.reset();

      if (!createAnother) {
        setModalOpened(false);
      }

      setNotification({ message: 'Ingrédient créé avec succès !', color: 'green' });
    }
    } catch (error) {
      console.error(error);
      setNotification({ message: 'Erreur lors de la création', color: 'red' });
    }
  };

  // Handler pour ouvrir le modal d'édition
  const openEditModal = (ingredient: IngredientResponseDTO) => {
    setEditingIngredient(ingredient);
    form.setValues({
      name: ingredient.name,
      description: ingredient.description || '',
      measuringUnitId: ingredient.measuringUnits?.map(mu => mu.id) || [],
    });
    setModalOpened(true);
  };

  // Handler pour ouvrir le modal de création
  const openCreateModal = () => {
    setEditingIngredient(null);
    form.reset();
    setModalOpened(true);
  };

  // Handler pour fermer le modal 
  const closeModal = () => {
    setModalOpened(false);
    setEditingIngredient(null);
    form.reset();
  };

  // Handler suppression
  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer cet ingrédient ?')) return;
    try {
      await ingredientService.deleteIngredient(id);
      setIngredients((prev) => prev.filter((cat) => cat.id !== id));
      setNotification({ message: 'Ingrédient supprimé', color: 'green' });
    } catch (error) {
      console.error(error);
      setNotification({ message: 'Erreur lors de la suppression', color: 'red' });
    }
  };

  // Filtrage local
  const filtered = ingredients.filter(
    (cat) =>
      cat.name.toLowerCase().includes(search.toLowerCase()) ||
      (cat.description && cat.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <Group mb="md" justify="space-between">
        <TextInput
          placeholder="Rechercher un ingrédient"
          value={search}
          onChange={(e) => setSearch(e.currentTarget.value)}
          style={{ flex: 1, maxWidth: 300 }}
        />
        <Button
          leftSection={<IconPlus size={16} />}
          onClick={openCreateModal}
          gradient={{ from: 'pink', to: 'yellow', deg: 60 }}
          variant="gradient"
        >
          Nouvel ingrédient
        </Button>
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
        <Table.ScrollContainer minWidth={600}>
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Nom</Table.Th>
                <Table.Th>Description</Table.Th>
                <Table.Th>Unités de mesure</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filtered.length === 0 ? (
                <Table.Tr>
                  <Table.Td colSpan={4}>
                    <em>Aucun ingrédient trouvé.</em>
                  </Table.Td>
                </Table.Tr>
              ) : (
                filtered.map((ing) => (
                  <Table.Tr key={ing.id}>
                    <Table.Td>{ing.name}</Table.Td>
                    <Table.Td>{ing.description}</Table.Td>
                    <Table.Td>
                      {Array.isArray(ing.measuringUnits) && ing.measuringUnits.length > 0
                        ? ing.measuringUnits.map(mu => mu?.name || '???').join(', ')
                        : 'N/A'}
                    </Table.Td>
                    <Table.Td>
                      <Group gap={0}>
                        <ActionIcon variant="subtle" color="gray">
                          <IconPencil 
                          size={16} 
                          onClick={() => openEditModal(ing)}
                          />
                        </ActionIcon>
                        <ActionIcon
                          variant="subtle"
                          color="red"
                          onClick={() => handleDelete(ing.id)}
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
        opened={modalOpened}
        onClose={closeModal}
        title="Créer un ingrédient"
        size="lg"
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput
            label="Nom"
            placeholder="Nom de l'ingrédient"
            {...form.getInputProps('name')}
            mb="sm"
            required
          />
          <TextInput
            label="Description"
            placeholder="Description"
            {...form.getInputProps('description')}
            mb="sm"
            required
          />
          <MultiSelect
            label="Unité de mesure"
            placeholder="Sélectionnez une unité"
            data={units.map((unit) => ({ value: String(unit.id), label: unit.name }))}
            value={form.values.measuringUnitId.map(String)} 
            onChange={(val) => form.setFieldValue(
              'measuringUnitId',
              Array.isArray(val) ? val.map(Number) : []
            )}
            mb="sm"
            required
            multiple
          />
          <Group justify="flex-end" mt="md">
            {!editingIngredient ? (
              <Switch
              checked={createAnother}
              onChange={(e) => setCreateAnother(e.currentTarget.checked)}
              color="orange"
              labelPosition="left"
              label="Créer un autre ingrédient"
            />
            ) : null}
            
            <Button
              type="button"
              variant="outline"
              color="orange"
              onClick={closeModal}
            >
              Annuler
            </Button>
            <Button type="submit" color="orange">
              {editingIngredient ? "Modifier" : "Créer"}
            </Button>
          </Group>
        </form>
      </Modal>
    </>
  );
}
