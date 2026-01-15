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
} from '@mantine/core';
import { IconPlus, IconPencil, IconTrash } from '@tabler/icons-react';
import { useForm } from '@mantine/form';
import { categoryService } from '../../../api/services/Category.service';
import { CreateCategoryDTO, CategoryResponseDTO } from '../../../api/types/Category.types';

export function CategoryList() {
  const [categories, setCategories] = useState<CategoryResponseDTO[]>([]);
  const [editingCategory, setEditingCategory] = useState<CategoryResponseDTO | null>(null);
  const [search, setSearch] = useState('');
  const [modalOpened, setModalOpened] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ message: string; color?: string } | null>(null);
  const [createAnother, setCreateAnother] = useState(false);

  const form = useForm<CreateCategoryDTO>({
    initialValues: { name: '', description: '' },
    validate: {
      name: (value) => (value.length < 2 ? 'Le nom doit faire au moins 2 caractères' : null),
      description: (value) => (value.length < 2 ? 'La description doit faire au moins 2 caractères' : null),
    },
  });

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await categoryService.getAllCategories();
      setCategories(data);
    } catch (err) {
      console.error(err);
      setError('Erreur de chargement des catégories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (values: CreateCategoryDTO) => {
    try {
      if (editingCategory) {
        const updated = await categoryService.updateCategory(editingCategory.id, values);
        setCategories((prev) =>
          prev.map((cat) => (cat.id === editingCategory.id ? updated : cat))
        );
        setNotification({ message: 'Catégorie modifiée avec succès !', color: 'green' });
      } else {
        const newCategory = await categoryService.createCategory(values);
        setCategories((prev) => [...prev, newCategory]);
        setNotification({ message: 'Catégorie créée avec succès !', color: 'green' });
        if (!createAnother) {
          setModalOpened(false);
        }
      }
      form.reset();
      setEditingCategory(null);
    } catch (error) {
      console.error(error);
      setNotification({
        message: editingCategory
          ? 'Erreur lors de la modification'
          : 'Erreur lors de la création',
        color: 'red',
      });
    }
  };

  const openCreateModal = () => {
    setEditingCategory(null);
    form.reset();
    setModalOpened(true);
    setCreateAnother(false);
  };

  const openEditModal = (category: CategoryResponseDTO) => {
    setEditingCategory(category);
    form.setValues({ name: category.name, description: category.description || '' });
    setModalOpened(true);
  };

  const closeModal = () => {
    setModalOpened(false);
    setEditingCategory(null);
    form.reset();
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer cette catégorie ?')) return;
    try {
      await categoryService.deleteCategory(id);
      setCategories((prev) => prev.filter((cat) => cat.id !== id));
      setNotification({ message: 'Catégorie supprimée', color: 'green' });
    } catch (error) {
      console.error(error);
      setNotification({ message: 'Erreur lors de la suppression', color: 'red' });
    }
  };

  const filtered = categories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(search.toLowerCase()) ||
      (cat.description && cat.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <Group mb="md" justify="space-between">
        <TextInput
          placeholder="Rechercher une catégorie"
          value={search}
          onChange={(e) => setSearch(e.currentTarget.value)}
          style={{ flex: 1, maxWidth: 300 }}
        />
        <Button
          leftSection={<IconPlus size={16} />}
          onClick={openCreateModal}
          variant="gradient"
          gradient={{ from: 'pink', to: 'yellow' }}
        >
          Nouvelle catégorie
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
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filtered.length === 0 ? (
                <Table.Tr>
                  <Table.Td colSpan={3}>
                    <em>Aucune catégorie trouvée.</em>
                  </Table.Td>
                </Table.Tr>
              ) : (
                filtered.map((cat) => (
                  <Table.Tr key={cat.id}>
                    <Table.Td>{cat.name}</Table.Td>
                    <Table.Td>{cat.description}</Table.Td>
                    <Table.Td>
                      <Group gap={0}>
                        <ActionIcon variant="subtle" color="gray" onClick={() => openEditModal(cat)}>
                          <IconPencil size={16} />
                        </ActionIcon>
                        <ActionIcon variant="subtle" color="red" onClick={() => handleDelete(cat.id)}>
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
      title={editingCategory ? "Modifier la catégorie" : "Créer une catégorie"}
      size="lg">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput label="Nom" placeholder="Nom de la catégorie" {...form.getInputProps('name')} mb="sm" required />
          <TextInput label="Description" placeholder="Description" {...form.getInputProps('description')} mb="sm" required />
          <Group justify="flex-end" mt="md">
            {!editingCategory ? (
            <Switch
              checked={createAnother}
              onChange={(e) => setCreateAnother(e.currentTarget.checked)}
              color="orange"
              labelPosition="left"
              label="Créer une autre catégorie"
            />
          ) : null } 
          
            <Button type="button" variant="outline" color="orange" onClick={closeModal}>
              Annuler
            </Button>
            <Button type="submit" color="orange">
              {editingCategory ? "Modifier" : "Créer"}
            </Button>
          </Group>
        </form>
      </Modal>
    </>
  );
}
