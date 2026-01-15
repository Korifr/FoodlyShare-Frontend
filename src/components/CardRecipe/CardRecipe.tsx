import { IconStar } from '@tabler/icons-react';
import {
  ActionIcon,
  Avatar,
  Badge,
  Card,
  Group,
  Image,
  Text,
  useMantineTheme,
} from '@mantine/core';
import classes from './CardRecipe.module.css';
import { Link } from 'react-router-dom';



type CardRecipeProps = {
  title: string;
  image: string;
  categories: string[];
  country: string;
  author: {
    name: string;
    avatar: string;
    link: string;
  };
  postedAt: string;
  rating: number;
  ratingCount: number;
  };

  function getMonthsDifference(dateString: string): number {
    const postedDate = new Date(dateString);
    const currentDate = new Date();
    const monthsDifference =
      (currentDate.getFullYear() - postedDate.getFullYear()) * 12 +
      (currentDate.getMonth() - postedDate.getMonth());
    return monthsDifference;
  }
  


export function CardRecipe(


  { title, image, categories, country, author, postedAt, rating, ratingCount }: CardRecipeProps
) {
  const theme = useMantineTheme();


  return (
    <Card 
    withBorder
    padding="lg" 
    radius="md" 
    w={300} 
    shadow='xs'
    className={classes.card}
    style={{ 
      height: '100%',  
    }}
    >
      <Card.Section mb="sm"
      style={{
        overflow: 'hidden',
        
      }}>
        <Link to={`/recipe/name?name=${title}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <Image
            src={image}
            alt={title}
            height={180}
            width="100%"
            fit='cover'
            style={{
              maxHeight: 180,
              transition: 'transform 0.3s ease',
              objectFit: 'cover',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          />
        </Link>
      </Card.Section>
      
      <Group>
        {categories.map((category, index) => (
          <Badge
            key={index}
            variant="gradient"
            gradient={{ from: 'pink', to: 'yellow' }}
            mr={5}
          >
            {category}
          </Badge>
        ))}
        
        <Badge w="fit-content" variant="gradient" gradient={{ from: 'pink', to: 'yellow' }}>
          {country}
        </Badge>
      </Group>
      <Link to={`/recipe/name?name=${title}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <Text fw={700} className={classes.title} mt="xs">
        {title}
      </Text>
      </Link>


        <Group mt="lg">
          <Link
          to={author.link}
          style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <Avatar
              src={author.avatar}
              alt={author.name}
              radius="sm"  
            />
          </Link>
          <div>
            <Link
            to={author.link}
            style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <Text fw={500}>{author.name}</Text>
            </Link>
            <Text fz="xs" c="dimmed">
              posté il y a {getMonthsDifference(postedAt)} mois
            </Text>
          </div>
        </Group>
      

      <Card.Section className={classes.footer}>
        <Group justify="space-between">
          <Text fz="xs" c="dimmed">
            {ratingCount} votes sur cette recettes
          </Text>
          <Group gap={0}>
            <ActionIcon variant="subtle" color="gray">
              <IconStar size={20} color={theme.colors.orange[6]} stroke={1.5} />
            </ActionIcon>
            <Text>{rating.toFixed(1)}</Text>
          </Group>
        </Group>
      </Card.Section>
    </Card>
  );
}