import { Avatar, Badge, Group, Table, Text, ActionIcon, TextInput, Notification, Loader, Modal, Select, Button} from '@mantine/core';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import { useState, useEffect } from 'react';
import { RoleEnum, UserResponseDTO, UpdateUserRoleDTO } from '../../../api/types';
import { userService } from '../../../api/services/User.service';
import { StatusEnum } from '../../../api/types';

export function UserList() {
  const [users, setUsers] = useState<UserResponseDTO[]>([]);
  const [editingUser, setEditingUser] = useState<UserResponseDTO | null>(null);
  const [editingRole, setEditingRole] = useState<UpdateUserRoleDTO>({ role: RoleEnum.USER });
  const [mode, setMode] = useState<'status' | 'role' | null>(null);
  const [search, setSearch] = useState('');
  const [modalOpened, setModalOpened] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ message: string; color?: string } | null>(null);

  // Charger les users au montage
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('Chargement des utilisateurs...');
        const data = await userService.getAllUsers();
        console.log('Données reçues:', data);
        setUsers(data);
      } catch (err) {
        console.error('Erreur lors du chargement:', err);
        setError("Erreur de chargement des utilisateurs");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);


  // Handler suppression
  const handleDelete = async (id: number) => {
    if (!window.confirm('Supprimer cet utilisateur ?')) return;
    try {
      await userService.deleteUser(id);
      setUsers((prev) => prev.filter((user) => user.id !== id));
      setNotification({ message: 'Utilisateur supprimé', color: 'green' });
    } catch (error) {
      console.error(error);
      setNotification({ message: 'Erreur lors de la suppression', color: 'red' });
    }
  };

  const openModalUpdate = (user: UserResponseDTO) => {
    setEditingUser(user);
    setMode(null);
    setModalOpened(true);
  };

  const handleSaveStatus = async () => {
    if (!editingUser) return;
    try {
      await userService.updateUserStatus(editingUser.id, editingUser.status);
      setUsers((prev) => prev.map((user) => (user.id === editingUser.id ? { ...user, status: editingUser.status } : user)));
      setEditingUser(null);
      setModalOpened(false);
      setNotification({ message: 'Statut mis à jour', color: 'green' });
    } catch (error) {
      console.error(error);
      setNotification({ message: 'Erreur lors de la mise à jour du statut', color: 'red' });
    }
  };

  const handleSaveRole = async () => {
    if (!editingUser) return;
    try {
      await userService.updateUserRole(editingUser.id, editingRole);
      setUsers((prev) =>
        prev.map((user) =>
          user.id === editingUser.id ? { ...user, role: editingRole.role } : user
        )
      );
      setEditingUser(null);
      setModalOpened(false);
      setNotification({ message: 'Rôle mis à jour', color: 'green' });
    } catch (error) {
      console.error(error);
      setNotification({ message: 'Erreur lors de la mise à jour du rôle', color: 'red' });
    }
  };

  // Filtrage local (pour petits datasets)
  const filtered = users.filter(
    (user) =>
      (user.username && user.username.toLowerCase().includes(search.toLowerCase())) ||
      (user.email && user.email.toLowerCase().includes(search.toLowerCase()))
  );

  const rows = filtered.map((user) => {
    // Fonction pour déterminer si l'utilisateur est admin
    const isAdmin = () => {
      return user.roles.includes(RoleEnum.ADMIN);
    };

    return (
    <>
      <Table.Tr key={user.id}>
        <Table.Td>
          <Group gap="sm">
            <Avatar size={40} src={user.cloudPathPhoto} radius={40} />
            <div>
              <Text fz="sm" fw={500}>
                {user.username}
              </Text>
              <Text fz="xs" c="dimmed">
                {user.email}
              </Text>
            </div>
          </Group>
        </Table.Td>

        <Table.Td>
          {isAdmin() ? (
            <Badge color="red" fullWidth variant="light">
              Admin
            </Badge>
          ) : (
            <Badge fullWidth variant="light">
              User
            </Badge>
          )}
        </Table.Td>

        <Table.Td>
          {user.status === StatusEnum.ACTIVE ? (
            <Badge color="green" fullWidth variant="light">
              Active
            </Badge>
          ) : (
            <Badge color="gray" fullWidth variant="light">
              Disabled
            </Badge>
          )}
        </Table.Td>
        
        <Table.Td>
          <Group gap={0} justify="flex-end">
            <ActionIcon variant="subtle" color="gray" onClick={() => openModalUpdate(user)}>
              <IconPencil size={16} stroke={1.5}/>
            </ActionIcon>
            <ActionIcon variant="subtle" color="red" onClick={() => handleDelete(user.id)}>
              <IconTrash size={16} stroke={1.5} />
            </ActionIcon>
          </Group>
        </Table.Td>
      </Table.Tr>
    </>
    );
  });

  return (
    <>
      <Group mb="md" justify="space-between">
        <TextInput
          placeholder="Rechercher un utilisateur"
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
        <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
          <Loader />
        </div>
      ) : error ? (
        <Notification color="red">{error}</Notification>
      ) : (
        <Table.ScrollContainer minWidth={800}>
          <Table verticalSpacing="sm">
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Employee</Table.Th>
                <Table.Th>Role</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filtered.length === 0 ? (
                <Table.Tr>
                  <Table.Td colSpan={4}>
                    <em>Aucun utilisateur trouvé.</em>
                  </Table.Td>
                </Table.Tr>
              ) : (
                rows
              )}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      )}
<Modal 
  opened={modalOpened} 
  onClose={() => setModalOpened(false)} 
  title={`Modifier ${editingUser?.username}`}
>
  {!mode ? (
    <Group grow>
      <Button variant="gradient" gradient={{ from: 'pink', to: 'yellow' }} onClick={() => setMode('status')}>Changer statut</Button>
      <Button variant="gradient" gradient={{ from: 'pink', to: 'yellow' }} onClick={() => setMode('role')}>Changer rôle</Button>
    </Group>
  ) : (
    <>
      {mode === 'status' && (
        <Select
          label="Statut"
          value={editingUser?.status}
          onChange={(value) =>
            setEditingUser((prev) =>
              prev ? { ...prev, status: value as StatusEnum } : prev
            )
          }
          data={[
            { value: StatusEnum.ACTIVE, label: 'Active' },
            { value: StatusEnum.INACTIVE, label: 'Disabled' },
            { value: StatusEnum.BANNED, label: 'Banned' },
          ]}
        />
      )}

      {mode === 'role' && (
        <Select
          label="Rôle"
          value={editingRole.role}
          onChange={(value) =>
            setEditingRole({ role: value as RoleEnum } )
          }
          data={[
            { value: RoleEnum.ADMIN, label: 'Admin' },
            { value: RoleEnum.USER, label: 'User' },
            { value: RoleEnum.MODERATOR, label: 'Moderator' },
          ]}
        />
      )}

      <Group mt="md" justify="flex-end">
        <Button color="orange" variant="outline" onClick={() => setMode(null)}>
          Retour
        </Button>
        {mode === 'status' && <Button variant="gradient" gradient={{ from: 'pink', to: 'yellow' }} onClick={handleSaveStatus}>Enregistrer</Button>}
        {mode === 'role' && <Button variant="gradient" gradient={{ from: 'pink', to: 'yellow' }} onClick={handleSaveRole}>Enregistrer</Button>}
      </Group>
    </>
  )}
</Modal>
    </>
  );
}