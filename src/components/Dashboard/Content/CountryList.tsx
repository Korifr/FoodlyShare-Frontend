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
import { countryService } from '../../../api/services/Country.service';
import { CreateCountryDTO, CountryResponseDTO } from '../../../api/types/Country.types';

export function CountryList() {
  const [countries, setCountries] = useState<CountryResponseDTO[]>([]);
  const [editingCountry, setEditingCountry] = useState<CountryResponseDTO | null>(null);
  const [search, setSearch] = useState('');
  const [modalOpened, setModalOpened] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ message: string; color?: string } | null>(null);
  const [createAnother, setCreateAnother] = useState(false);

  // Formulaire Mantine
  const form = useForm<CreateCountryDTO>({
    initialValues: { name: '', description: '' },
    validate: {
      name: (value) => (value.length < 2 ? 'Le nom doit faire au moins 2 caractères' : null),
      description: (value) => (value.length < 2 ? 'La description doit faire au moins 2 caractères' : null),
    },
  });

  // Chargement des pays
  const loadData = async () => {
    try {
      setLoading(true);
      const data = await countryService.getAllCountries();
      setCountries(data);
    } catch (err) {
      console.error(err);
      setError('Erreur de chargement des pays');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Création ou modification
  const handleSubmit = async (values: CreateCountryDTO) => {
    try {
      if (editingCountry) {
        // Mode édition
        const updated = await countryService.updateCountry(editingCountry.id, values);
        setCountries((prev) =>
          prev.map((country) => (country.id === editingCountry.id ? updated : country))
        );
        setNotification({ message: 'Pays modifié avec succès !', color: 'green' });
      } else {
        // Mode création
        const newCountry = await countryService.createCountry(values);
        setCountries((prev) => [...prev, newCountry]);
        setNotification({ message: 'Pays créé avec succès !', color: 'green' });
        if (!createAnother) {
          setModalOpened(false);
        }
      }
      form.reset();
      setEditingCountry(null);
    } catch (error) {
      console.error(error);
      setNotification({ message: 'Erreur lors de la sauvegarde', color: 'red' });
    }
  };

  // Ouvrir modal création
  const openCreateModal = () => {
    setEditingCountry(null);
    form.reset();
    setModalOpened(true);
    setCreateAnother(false);
  };

  // Ouvrir modal édition
  const openEditModal = (country: CountryResponseDTO) => {
    setEditingCountry(country);
    form.setValues({ name: country.name, description: country.description || '' });
    setModalOpened(true);
  };

  // Fermer modal
  const closeModal = () => {
    setModalOpened(false);
    setEditingCountry(null);
    form.reset();
  };

  // Supprimer
  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer ce pays ?')) return;
    try {
      await countryService.deleteCountry(id);
      setCountries((prev) => prev.filter((country) => country.id !== id));
      setNotification({ message: 'Pays supprimé', color: 'green' });
    } catch (error) {
      console.error(error);
      setNotification({ message: 'Erreur lors de la suppression', color: 'red' });
    }
  };

  // Filtrage local
  const filtered = countries.filter(
    (country) =>
      country.name.toLowerCase().includes(search.toLowerCase()) ||
      (country.description && country.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <Group mb="md" justify="space-between">
        <TextInput
          placeholder="Rechercher un pays"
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
          Nouveau pays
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
                    <em>Aucun pays trouvé.</em>
                  </Table.Td>
                </Table.Tr>
              ) : (
                filtered.map((country) => (
                  <Table.Tr key={country.id}>
                    <Table.Td>{country.name}</Table.Td>
                    <Table.Td>{country.description}</Table.Td>
                    <Table.Td>
                      <Group gap={0}>
                        <ActionIcon
                          variant="subtle"
                          color="gray"
                          onClick={() => openEditModal(country)}
                        >
                          <IconPencil size={16} />
                        </ActionIcon>
                        <ActionIcon
                          variant="subtle"
                          color="red"
                          onClick={() => handleDelete(country.id)}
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
        title={editingCountry ? 'Modifier un pays' : 'Créer un pays'}
        size="lg"
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput
            label="Nom"
            placeholder="Nom du pays"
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
          <Group justify="flex-end" mt="md">
          {!editingCountry ? (
            <Switch
              checked={createAnother}
              onChange={(e) => setCreateAnother(e.currentTarget.checked)}
              color="orange"
              labelPosition="left"
              label="Créer un autre pays"
            />
          ) : null } 
          
            <Button type="button" variant="outline" color="orange" onClick={closeModal}>
              Annuler
            </Button>
            <Button type="submit" color="orange">
              {editingCountry ? 'Modifier' : 'Créer'}
            </Button>
          </Group>
        </form>
      </Modal>
    </>
  );
}
