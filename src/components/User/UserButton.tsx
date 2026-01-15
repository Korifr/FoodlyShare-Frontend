import { Avatar, Group, Text, UnstyledButton } from '@mantine/core';
import classes from './UserButton.module.css';
import { useAuth } from '../../api/hooks/useAuth';


export function UserButton() {

  const { user } = useAuth();

  if (!user) {
    return null; 
  }


  return (
    <UnstyledButton className={classes.user}>
      <Group>
        <Avatar
          src={user.photo || "https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-8.png"}
          radius="xl"
        />

        <div style={{ flex: 1 }}>
          <Text size="sm" fw={500}>
            {user?.username || 'Utilisateur inconnu'}
          </Text>

          <Text c="dimmed" size="xs">
            {user?.email || 'Email non disponible'}
          </Text>
        </div>
      </Group>
    </UnstyledButton>
  );
}