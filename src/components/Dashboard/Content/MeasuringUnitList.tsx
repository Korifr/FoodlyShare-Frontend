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
  Switch
} from '@mantine/core';
import { IconPlus, IconPencil, IconTrash } from '@tabler/icons-react';
import { useForm } from '@mantine/form';
import { measuringUnitService } from '../../../api/services/MeasuringUnit.service';
import { CreateMeasuringUnitDTO, MeasuringUnitResponseDTO } from '../../../api/types/MeasuringUnit.types';

export function MeasuringUnitList() {
  const [measuringUnits, setMeasuringUnits] = useState<MeasuringUnitResponseDTO[]>([]);
  const [search, setSearch] = useState('');
  const [modalOpened, setModalOpened] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ message: string; color?: string } | null>(null);
  const [editingUnit, setEditingUnit] = useState<MeasuringUnitResponseDTO | null>(null);
  const [createAnother, setCreateAnother] = useState(false);

  // Formulaire Mantine
  const form = useForm<CreateMeasuringUnitDTO>({
    initialValues: { name: '', description: '' },
    validate: {
      name: (value) => (value.length < 2 ? 'Le nom doit faire au moins 2 caractères' : null),
      description: (value) => (value.length < 1 ? 'La description doit faire au moins 2 caractères' : null),
    },
  });

  // Charger les unités de mesure
  const loadData = async () => {
    try {
      setLoading(true);
      const data = await measuringUnitService.getAllMeasuringUnits();
      setMeasuringUnits(data);
    } catch (err) {
      console.error(err);
      setError("Erreur de chargement des unités de mesure");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Créer ou mettre à jour
  const handleSubmit = async (values: CreateMeasuringUnitDTO) => {
    try {
      if (editingUnit) {
        // Mode édition
        const updated = await measuringUnitService.updateMeasuringUnit(editingUnit.id, values);
        setMeasuringUnits((prev) =>
          prev.map((unit) => (unit.id === editingUnit.id ? updated : unit))
        );
        setNotification({ message: 'Unité de mesure mise à jour avec succès !', color: 'green' });

      } else {
        // Mode création
        const newUnit = await measuringUnitService.createMeasuringUnit(values);

        const payload = {
          name: values.name,
          description: values.description,
        };

          const newUnits = await measuringUnitService.createMeasuringUnit(payload);
          setMeasuringUnits((prev) => [...prev, newUnits]);
          form.reset();
        
          if (!createAnother) {
            setModalOpened(false);
          }
        
        setMeasuringUnits((prev) => [...prev, newUnit]);
        setNotification({ message: 'Unité de mesure créée avec succès !', color: 'green' });
      }
      form.reset();
      setEditingUnit(null);
      setModalOpened(false);
    } catch (error) {
      console.error(error);
      setNotification({ message: 'Erreur lors de la sauvegarde', color: 'red' });
    }
  };

  // Handler pour fermer le modal
  const closeModal = () => {
    setModalOpened(false);    
    setEditingUnit(null);
    form.reset();
  };  

  // Handler pour ouvrir le modal en mode création
  const openCreateModal = () => {
    setEditingUnit(null);
    form.reset();
    setModalOpened(true);
  };

  // Handler pour ouvrir le modal en mode édition
  const openEditModal = (unit: MeasuringUnitResponseDTO) => {
    setEditingUnit(unit);
    form.setValues({ name: unit.name, description: unit.description || '' });
    setModalOpened(true);
  };

  // Supprimer
  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer cette unité de mesure ?')) return;
    try {
      await measuringUnitService.deleteMeasuringUnit(id);
      setMeasuringUnits((prev) => prev.filter((unit) => unit.id !== id));
      setNotification({ message: 'Unité de mesure supprimée', color: 'green' });
    } catch (error) {
      console.error(error);
      setNotification({ message: 'Erreur lors de la suppression', color: 'red' });
    }
  };

  // Filtrage
  const filtered = measuringUnits.filter(
    (unit) =>
      unit.name.toLowerCase().includes(search.toLowerCase()) ||
      (unit.description && unit.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <Group mb="md" justify="space-between">
        <TextInput
          placeholder="Rechercher une unité de mesure"
          value={search}
          onChange={(e) => setSearch(e.currentTarget.value)}
          style={{ flex: 1, maxWidth: 300 }}
        />
        <Button
          leftSection={<IconPlus size={16} />}
          onClick={() => {
            openCreateModal();
            setCreateAnother(false);
          }}
          variant='gradient'
          gradient={{ from: 'pink', to: 'yellow' }}
        >
          Nouvelle unité de mesure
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
                    <em>Aucune unité de mesure trouvée.</em>
                  </Table.Td>
                </Table.Tr>
              ) : (
                filtered.map((unit) => (
                  <Table.Tr key={unit.id}>
                    <Table.Td>{unit.name}</Table.Td>
                    <Table.Td>{unit.description}</Table.Td>
                    <Table.Td>
                      <Group gap={0}>
                        <ActionIcon
                          variant="subtle"
                          color="gray"
                          onClick={() => openEditModal(unit)}
                        >
                          <IconPencil size={16} />
                        </ActionIcon>
                        <ActionIcon
                          variant="subtle"
                          color="red"
                          onClick={() => handleDelete(unit.id)}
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
        title={editingUnit ? 'Modifier une unité de mesure' : 'Créer une unité de mesure'}
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput
            label="Nom"
            placeholder="Nom de l'unité de mesure"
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
            {!editingUnit ? (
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
              {editingUnit ? "Modifier" : "Créer"}
            </Button>
          </Group>
        </form>
      </Modal>
    </>
  );
}
