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
import { tagService } from '../../../api/services/Tag.service';
import { CreateTagDTO, TagResponseDTO } from '../../../api/types/Tag.types';

export function TagList() {
  const [tags, setTags] = useState<TagResponseDTO[]>([]);
  const [editingTag, setEditingTag] = useState<TagResponseDTO | null>(null);
  const [search, setSearch] = useState('');
  const [modalOpened, setModalOpened] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ message: string; color?: string } | null>(null);
  const [createAnother, setCreateAnother] = useState(false);

  // Formulaire Mantine
  const form = useForm<CreateTagDTO>({
    initialValues: { name: '' },
    validate: {
      name: (value) => (value.length < 2 ? 'Le nom doit faire au moins 2 caractères' : null),
    },
  });

  // Charger les tags
  const loadData = async () => {
    try {
      setLoading(true);
      const data = await tagService.getAllTags();
      setTags(data);
    } catch (err) {
      console.error(err);
      setError("Erreur de chargement des tags");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Créer ou modifier
  const handleSubmit = async (values: CreateTagDTO) => {
    try {
      if (editingTag) {
        // Mode édition
        const updated = await tagService.updateTag(editingTag.id, values);
        setTags((prev) =>
          prev.map((tag) => (tag.id === editingTag.id ? updated : tag))
        );
        setNotification({ message: 'Tag modifié avec succès !', color: 'green' });
      } else {
        // Mode création
        const newTag = await tagService.createTag(values);
        setTags((prev) => [...prev, newTag]);
        setNotification({ message: 'Tag créé avec succès !', color: 'green' });
        if (!createAnother) {
          setModalOpened(false);
        }
      }
      form.reset();
      setEditingTag(null);
    } catch (error) {
      console.error(error);
      setNotification({ message: 'Erreur lors de la création/modification', color: 'red' });
    }
  };

  // Ouvrir modal création
  const openCreateModal = () => {
    setEditingTag(null);
    form.reset();
    setModalOpened(true);
    setCreateAnother(false);
  };

  // Ouvrir modal édition
  const openEditModal = (tag: TagResponseDTO) => {
    setEditingTag(tag);
    form.setValues({ name: tag.name });
    setModalOpened(true);
  };

  // Fermer modal
  const closeModal = () => {
    setModalOpened(false);
    setEditingTag(null);
    form.reset();
  };

  // Supprimer
  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer ce tag ?')) return;
    try {
      await tagService.deleteTag(id);
      setTags((prev) => prev.filter((tag) => tag.id !== id));
      setNotification({ message: 'Tag supprimé', color: 'green' });
    } catch (error) {
      console.error(error);
      setNotification({ message: 'Erreur lors de la suppression', color: 'red' });
    }
  };

  // Filtrage
  const filtered = tags.filter(
    (tag) => tag.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Group mb="md" justify="space-between">
        <TextInput
          placeholder="Rechercher un tag"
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
          Nouveau tag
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
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filtered.length === 0 ? (
                <Table.Tr>
                  <Table.Td colSpan={2}>
                    <em>Aucun tag trouvé.</em>
                  </Table.Td>
                </Table.Tr>
              ) : (
                filtered.map((tag) => (
                  <Table.Tr key={tag.id}>
                    <Table.Td>{tag.name}</Table.Td>
                    <Table.Td>
                      <Group gap={0}>
                        <ActionIcon
                          variant="subtle"
                          color="gray"
                          onClick={() => openEditModal(tag)}
                        >
                          <IconPencil size={16} />
                        </ActionIcon>
                        <ActionIcon
                          variant="subtle"
                          color="red"
                          onClick={() => handleDelete(tag.id)}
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
        title={editingTag ? 'Modifier un tag' : 'Créer un tag'}
        size='lg'
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput
            label="Nom"
            placeholder="Nom du tag"
            {...form.getInputProps('name')}
            mb="sm"
            required
          />
          <Group justify="flex-end" mt="md">
          {!editingTag ? (
            <Switch
              checked={createAnother}
              onChange={(e) => setCreateAnother(e.currentTarget.checked)}
              color="orange"
              labelPosition="left"
              label="Créer un autre tag"
            />
          ): null}
          
            <Button type="button" variant="outline" color="orange" onClick={closeModal}>
              Annuler
            </Button>
            <Button type="submit" color="orange">
              {editingTag ? 'Modifier' : 'Créer'}
            </Button>
          </Group>
        </form>
      </Modal>
    </>
  );
}
