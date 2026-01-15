import { IconBulb, IconPlus, IconSearch} from '@tabler/icons-react';
import {
  ActionIcon,
  Box,
  Group,
  Text,
  TextInput,
  Tooltip,
  Modal,
  Button,
  Stack,
} from '@mantine/core';
import { useDisclosure, useInputState } from '@mantine/hooks';
import classes from './NavbarSearch.module.css';
import { UserButton } from '../User/UserButton';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


// Predefined default collections that will always be shown
const defaultCollections = [
  { emoji: '👥', label: 'Users', url: '/dashboard/users' },
  { emoji: '📚', label: 'Recipes', url: '/dashboard/recipes' },
  { emoji: '🗂️', label: 'Category', url: '/dashboard/category' },
  { emoji: '🌍', label: 'Country', url: '/dashboard/country' },
  { emoji: '🍳', label: 'Ingredient', url: '/dashboard/ingredient' },
  { emoji: '⚖️', label: 'Measuring unit', url: '/dashboard/measuring-unit' },
  { emoji: '🏷️', label: 'Tag', url: '/dashboard/tag' }
];

type Collection = {
  emoji: string;
  label: string;
  url: string;
};

export function NavbarSearch() {
  // Now we only store custom collections in localStorage
  const [customCollections, setCustomCollections] = useState<Collection[]>(() => {
    const stored = localStorage.getItem('customCollections');
    return stored ? JSON.parse(stored) : [];
  });

  // Save custom collections to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('customCollections', JSON.stringify(customCollections));
  }, [customCollections]);

  const navigate = useNavigate();



  // Create a reusable function for collection links
  const renderCollectionLink = (collection: Collection) => (
    <a
      href="#"
      onClick={(event) => {
        event.preventDefault();
        navigate(collection.url);
      }}
      key={collection.label}
      className={classes.collectionLink}
    >
      <Box component="span" mr={9} fz={16}>
        {collection.emoji}
      </Box>{' '}
      {collection.label}
    </a>
  );

  
  // Render custom collections
  const customCollectionLinks = customCollections.map(renderCollectionLink);

  const [opened, { open, close }] = useDisclosure(false);
  const [search, setSearch] = useState('');
  const [newCollection, setNewCollection] = useInputState('');
  const [emojiInput, setEmojiInput] = useInputState('📁'); // Default emoji

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCollection.trim()) return;

    const newItem: Collection = {
      emoji: emojiInput || '📁',
      label: newCollection.trim(),
      url: `/dashboard/${newCollection.trim().toLowerCase().replace(/\s+/g, '-')}`,
    };

    setCustomCollections((prev) => [...prev, newItem]);
    setNewCollection('');
    setEmojiInput('📁'); // Reset to default emoji
    close();
  };

  // Function to delete all custom collections
  const clearCustomCollections = () => {
    setCustomCollections([]);
  };

  const filtered = defaultCollections.filter(
    (coll) =>
      coll.label.toLowerCase().includes(search.toLowerCase())
  );

  const defaultCollectionLinksSearch = filtered.map(renderCollectionLink);

  return (
    <nav className={classes.navbar}>
      <div className={classes.section}>
        <UserButton />
      </div>

      <TextInput
        placeholder="Rechercher une collection"
        size="xs"
        value={search}
        onChange={(e) => setSearch(e.currentTarget.value)}
        leftSection={<IconSearch size={12} stroke={1.5} />}
        styles={{ section: { pointerEvents: 'none' } }}
        mb="sm"
      />


      <Modal opened={opened} onClose={close} title="Création d'une collection" centered>
        <form onSubmit={handleSubmit}>
          <Stack>
            <Group align="flex-end">
              <TextInput
                label="Emoji"
                placeholder="📁"
                value={emojiInput}
                onChange={setEmojiInput}
                style={{ width: '80px' }}
              />
              <TextInput
                label="Nom de la collection"
                placeholder="Ex: Projets"
                value={newCollection}
                onChange={setNewCollection}
                required
                style={{ flex: 1 }}
              />
            </Group>
            <Button type="submit">Ajouter</Button>
          </Stack>
        </form>
      </Modal>

      <div className={classes.section}>
        {/* Default Collections Section */}
        <Group className={classes.collectionsHeader} justify="space-between">
          <Text size="xs" fw={500} c="dimmed">
            Collections par défaut
          </Text>
        </Group>
        <div className={classes.collections}> {filtered.length > 0 ? (
            defaultCollectionLinksSearch
          ) : (
            <Text size="xs" c="dimmed" ta="center" fs="italic" mt="xs">
              Aucun résultat
            </Text>
          )}</div>
        
        {/* Custom Collections Section */}
        <Group className={classes.collectionsHeader} justify="space-between" mt="md">
          <Text size="xs" fw={500} c="dimmed">
            Mes collections
          </Text>
          <Group gap={2}>
            <Tooltip label="Supprimer mes collections" withArrow position="right">
              <ActionIcon variant="default" size={18} onClick={clearCustomCollections}>
                <IconBulb size={12} stroke={1.5} />
              </ActionIcon>
            </Tooltip>
            <Tooltip label="Créer une collection" withArrow position="right">
              <ActionIcon variant="default" size={18} onClick={open}>
                <IconPlus size={12} stroke={1.5} />
              </ActionIcon>
            </Tooltip>
          </Group>
        </Group>
        <div className={classes.collections}>
          {customCollectionLinks.length > 0 ? (
            customCollectionLinks
          ) : (
            <Text size="xs" c="dimmed" ta="center" fs="italic" mt="xs">
              Aucune collection personnalisée
            </Text>
          )}
        </div>
      </div>
    </nav>
  );
}