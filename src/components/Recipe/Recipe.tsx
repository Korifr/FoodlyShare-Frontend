import {
    Avatar,
    Button,
    Container,
    Group,
    Image,
    Paper,
    SimpleGrid,
    Text,
    Title,
    Accordion,
    List,
    Modal,
    TextInput,
    Textarea,
    Rating,
    Timeline,
  } from '@mantine/core';
import { IconStar } from '@tabler/icons-react';
import classes from './Recipe.module.css';
import { useParams, useSearchParams } from 'react-router-dom';
import { RecipesList } from './RecipeList';
import { useEffect, useState, } from 'react';
import { recipeService } from '../../api/services/recipe.service';
import { RecipeResponseDTO } from '../../api/types/Recipe.types';
import { CommentResponseDTO, CreateCommentDTO, CreateRatingDTO} from '../../api/types';
import { useForm } from '@mantine/form';
import { commentService } from '../../api/services/Comment.service';
import { useAuth } from '../../api/hooks/useAuth';
import { ratingService } from '../../api/services/Rating.service';
import { RatingResponseDTO } from '../../api/types/Rating.types';


  
  export function Recipe() {

    const { id } = useParams();
    const [searchParams] = useSearchParams();
    const recipeName = searchParams.get('name');
    const [recipes, setRecipes] = useState<RecipeResponseDTO | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [commentModalOpened, setCommentModalOpened] = useState(false);
    const [ratingModalOpened, setRatingModalOpened] = useState(false);
    const [, setNotification] = useState<{ message: string; color?: string } | null>(null);
    const [comment, setComment] = useState<CommentResponseDTO[]>([]);
    const [, setRate] = useState<RatingResponseDTO[]>([]);
    const { user } = useAuth();
    const baseUrl = import.meta.env.VITE_BASE_URL;

    useEffect(() => {
      const fetchRecipe = async () => {
        try {
          let data: RecipeResponseDTO | null = null;
    
          if (id) {
            data = await recipeService.getRecipeById(Number(id));
          } else if (recipeName) {
            const recipes = await recipeService.getRecipesByName(recipeName);
            if (recipes.length > 0) {
              data = recipes[0];
            } else {
              setError("Aucune recette trouvée avec ce nom.");
              return;
            }
          } else {
            setError("Aucun identifiant ou nom de recette fourni.");
            return;
          }
    
          console.log("🚀 Recette récupérée :", data);
          setRecipes(data);
          await fetchComments(data.id);
        } catch (err) {
          console.error(err);
          setError('Erreur de chargement de la recette');
        } finally {
          setLoading(false);
        }
      };

    const fetchComments = async (recipeId: number) => {

      try {
        const comments = await commentService.getAllCommentsByRecipeId(recipeId);
        setComment(comments);
      } catch (error) {
        console.error("Erreur lors de la récupération des commentaires", error);
      }
    };

      fetchComments(Number(id));
      fetchRecipe();
    }, [id, recipeName]);
    

    



    const formComment = useForm<CreateCommentDTO>({
      initialValues: { name: '', content: '', userId: user ? user.id : 1},
      validate: {
        name: (value) => (value.length < 2 ? 'Le nom doit faire au moins 2 caractères' : null),
        content: (value) => (value.length > 1000 ? 'La description doit faire moins de 1000 caractères' : null),
      },
    });

    const formRating = useForm<CreateRatingDTO>(
      {
        initialValues: { rate: 0, userId: user ? user.id : 1 },
        validate: {
          rate: (value) => (value < 1 || value > 5 ? 'La note doit faire entre 1 et 5' : null),
        },
      }
    )

      const handleCommentSubmit = async (values: CreateCommentDTO) => {
        if (!recipes?.id) {
          setNotification({ message: 'La recette n’a pas été trouvée.', color: 'red' });
          return;
        }
        console.log('Commentaire soumis :', values);
        try {
          const newCategory = await commentService.createComment(recipes?.id, values);
          setComment((prev) => [...prev, newCategory]);
          formComment.reset();
          setCommentModalOpened(false);
          setNotification({ message: 'Commentaire créée avec succès !', color: 'green' });
        } catch (error) {
            console.error(error);
          setNotification({ message: 'Erreur lors de la création', color: 'red' });
        }
      };


      const handleRatingSubmit = async (values: CreateRatingDTO) => {
        if (!recipes?.id) {
          setNotification({ message: 'La recette n’a pas été trouvée.', color: 'red' });
          return;
        }
        console.log('Note soumise :', values);
        try {
          const newRating = await ratingService.createRating(recipes?.id, values);
          setRate((prev) => [...prev, newRating]);
          formRating.reset();
          setRatingModalOpened(false);
          setNotification({ message: 'Note ajoutée avec succès !', color: 'green' });
        } catch (error) {
            console.error(error);
          setNotification({ message: 'Erreur lors de la création', color: 'red' });
        }
      };



    const information = [
      {
        value: 'Ingredient',
        description: (
          <>
          {recipes?.ingredients.map((ingredient) => (
              <List key={ingredient} spacing="xs" size="sm" icon={<IconStar size={16} stroke={1.5} color="orange" />}>
                <List.Item>
                  {ingredient}
                </List.Item>
              </List>
          ))}
        </>
        ),

      },
      {
        value: 'Etapes',
        description: (
          <>
            {recipes?.steps.map((step) => (
              <>
              <Title order={5}>{step.name}</Title>
              <Text key={step.id} size="sm" color="dimmed">
                {step.description}
              </Text>
              </>
            ))}
          </>
        )
      },
    ];

      
  const items = information.map((item) => (
    <Accordion.Item key={item.value} value={item.value}>
      <Accordion.Control>{item.value}</Accordion.Control>
      <Accordion.Panel>{item.description}</Accordion.Panel>
    </Accordion.Item>
  ));

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>{error}</p>;

  console.log("image", baseUrl)
  
console.log("createdAt :", recipes?.createdAt);

    return (
      <Container size="md" py="xl">

        <Group  className={classes.headerRecipe}>
            <Title order={1}>{recipes?.name}</Title>
            <Group>
              <Button onClick={() => setRatingModalOpened(true)} variant="gradient" gradient={{ from: 'pink', to: 'yellow' }}>Je note !</Button>
              <Button onClick={() => setCommentModalOpened(true)} variant="gradient" gradient={{ from: 'pink', to: 'yellow' }}>Je commente !</Button>
              
            </Group>
        </Group>

        <Group mt="xs" className={classes.author}>
        <div className={classes.authorInfo}>
          <Avatar src={recipes?.user.cloudPathPhoto ? `${baseUrl}${recipes.user.cloudPathPhoto}` : "https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-7.png"} radius="xl" size="sm" />
          <Text size="sm" c="dimmed">
            Par {recipes?.user.username} · Posté le {""}
            {recipes?.createdAt ? new Date(recipes.createdAt).toLocaleDateString("fr-FR", {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            }) : "Date inconnue"}
          </Text>
        </div>
          <Group>
            <IconStar size={16} stroke={1.5} color="orange" className={classes.starNote}/>
            <Text>{recipes?.averageRating} / 5 ({recipes?.ratingCount} notes)</Text>
          </Group>
        </Group>
  
        <Image
          src={
            recipes?.mediaRecipes?.[0]?.cloudPath
              ? `${baseUrl}${recipes.mediaRecipes[0].cloudPath}`
              : "https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
          }
          radius="md"
          alt={recipes?.name}
          mt="md"
          height={400}
          className={classes.imgRecipe}
        />
  
        <SimpleGrid cols={{ base: 1, sm: 2 }} mt="xl">
          <Paper shadow="xs" p="md" withBorder>
            <Text fw={500}>Temps total</Text>
            <Text>{recipes?.cookingTime} minutes ({recipes?.preparationTime} minutes de preparation)</Text>
          </Paper>
          <Paper shadow="xs" p="md" withBorder>
            <Text fw={500}>Pour</Text>
            <Text>{recipes?.quantityPortion
              } personnes</Text>
          </Paper>
        </SimpleGrid>

        <Accordion variant="separated" mt="xl" radius="md" defaultValue="Apples">
          {items}
        </Accordion>

        <Title order={2} mt="xl">
          Commentaires
        </Title>
        <Timeline active={-1} bulletSize={24} lineWidth={2} mt="md">
  {comment.length > 0 ? (
    comment.map((c) => (
      <Timeline.Item
        key={c.id}
        title={c.name}
        bullet={
          <Avatar
            src={c.user.cloudPathPhoto ? `${baseUrl}${c.user.cloudPathPhoto}` : "https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-7.png"}
            alt={c.user.username}
            radius="xl"
            size="sm"
          />
        }
        color="blue"
      >
        <Text size="xs" c="dimmed" mb={4}>
          Par {c.user.username}{" "}le{" "}
          {c.createdAt
            ? new Date(c.createdAt).toLocaleDateString('fr-FR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })
            : 'Date inconnue'}
        </Text>
        <Text size="sm">{c.content}</Text>
      </Timeline.Item>
    ))
  ) : (
    <Timeline.Item title="Aucun commentaire">
      <Text size="sm" c="dimmed">
        Cette recette n'a pas encore de commentaires.
      </Text>
    </Timeline.Item>
  )}
</Timeline>
  
        {/* Suggestions de recettes */}
        <Title order={2} mt="xl">
          Autres recettes
        </Title>
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md" mt="md" style={{ placeItems: 'center' }}>
          <RecipesList />
        </SimpleGrid>
  
        <Group justify="center" mt="xl">
          <Button variant="gradient" size="md" gradient={{ from: 'pink', to: 'yellow' }}>Retour aux recettes</Button>
        </Group>
        <Modal
              opened={commentModalOpened}
              onClose={() => setCommentModalOpened(false)}
              title="Commentez la recette"
            >
              <form onSubmit={formComment.onSubmit(handleCommentSubmit)}>
                <TextInput
                  label="Titre"
                  placeholder="Titre de votre commentaire"
                  {...formComment.getInputProps('name')}
                  mb="sm"
                  required
                />
                <Textarea
                  label="Contenu"
                  placeholder="Contenu de votre commentaire"
                  {...formComment.getInputProps('content')}
                  mb="sm"
                  required
                />
                <Button fullWidth type="submit" variant="gradient" gradient={{ from: 'pink', to: 'yellow' }}>
                  Commenter
                </Button>
              </form>
            </Modal>
            <Modal
              opened={ratingModalOpened}
              onClose={() => setRatingModalOpened(false)}
              title="Notez la recette"
            >
              <form onSubmit={formRating.onSubmit(handleRatingSubmit)}>
                <Group justify="center">
                  <Rating
                  value={formRating.values.rate}
                  fractions={2}
                  onChange={(value) => formRating.setFieldValue('rate', value)}  
                  size="xl"
                  mb="sm"
                  />
                </Group>
                <Button fullWidth type="submit" variant="gradient" gradient={{ from: 'pink', to: 'yellow' }}>
                  Noter
                </Button>
              </form>
            </Modal>
      </Container>

      
    );
  }