import {
    TextInput,
    NumberInput,
    Textarea,
    Button,
    MultiSelect,
    Select,
    Stack,
    Box,
    Group,
    ActionIcon,
  } from '@mantine/core';
import { useForm } from '@mantine/form';
import { Dropzone, MIME_TYPES } from '@mantine/dropzone';
import { IconPlus, IconTrash, IconPhoto } from '@tabler/icons-react';
import { CreateRecipeDTO, RecipeResponseDTO } from "../../api/types/Recipe.types";
import { recipeService } from '../../api/services/recipe.service';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { countryService } from '../../api/services/Country.service';
import { categoryService } from '../../api/services/Category.service';
import { ingredientService } from '../../api/services/Ingredient.service';
import { tagService } from '../../api/services/Tag.service';
import { useAuth } from '../../api/hooks/useAuth';
import type {CreateMediaRecipeDTO } from '../../api/types/MediaRecipe.types';
import type { CreateStepDTO } from '../../api/types/Step.types';

type MediaRecipeForm = CreateMediaRecipeDTO & { 
  id: number 
  file?: File; // Pour stocker le fichier avant l'envoi};
};
type StepForm = CreateStepDTO & { id: number };


type RecipeFormValues = Omit<CreateRecipeDTO, 'mediaRecipes' | 'steps'> & {
  mediaRecipes: MediaRecipeForm[];
  steps: StepForm[];
};

// En dehors de CreateRecipe
const StepFields = ({ form }: { form: ReturnType<typeof useForm<RecipeFormValues>> }) => (
  <>
    <Group mt="md">
      <h3>Étapes</h3>
      <ActionIcon
        onClick={() => form.insertListItem('steps', { id: Date.now(), name: '', description: '' })}
        color="green"
      >
        <IconPlus />
      </ActionIcon>
    </Group>

    {form.values.steps.map((step, index) => (
      <Box
        key={step.id}
        mt="sm"
        p="sm"
        style={{ border: '1px solid #eee', borderRadius: 8 }}
      >
        <Group>
          <TextInput
            label={`Étape ${index + 1}`}
            placeholder="Nom de l'étape"
            required
            {...form.getInputProps(`steps.${index}.name`)}
          />
          <ActionIcon
            onClick={() => form.removeListItem('steps', index)}
            color="red"
          >
            <IconTrash />
          </ActionIcon>
        </Group>

        <Textarea
          mt={20}
          label="Description"
          placeholder="Décrivez cette étape"
          required
          {...form.getInputProps(`steps.${index}.description`)}
        />
      </Box>
    ))}
  </>
);

const MediaFields = ({ form, mediaIdRef }: { form: ReturnType<typeof useForm<RecipeFormValues>>, mediaIdRef: React.MutableRefObject<number> }) => {
  
  return (
    <>
      <Group mt="md">
        <h3>Médias</h3>
        <ActionIcon onClick={() => form.insertListItem('mediaRecipes', { id: mediaIdRef.current++, name: '', description: '', mediaPath: '', cloudPath: '' })} color="green">
          <IconPlus />
        </ActionIcon>
      </Group>
      {form.values.mediaRecipes.map((_, index) => (
        <Box key={index} mt="sm" p="sm" style={{ border: '1px solid #eee', borderRadius: 8 }}>
          <Group>
            <TextInput
              label={`Media ${index + 1}`}
              placeholder="Nom du media"
              required
              {...form.getInputProps(`mediaRecipes.${index}.name`)}
            />
            <ActionIcon onClick={() => form.removeListItem('mediaRecipes', index)} color="red">
              <IconTrash />
            </ActionIcon>
          </Group>
          <Textarea
            mt={20}
            label="Description"
            placeholder="Description du media"
            required
            {...form.getInputProps(`mediaRecipes.${index}.description`)}
          />
          <Dropzone
            mt={20}
            onDrop={(files) => {
              if (files.length === 0) return;
            
              const file = files[0];
              const objectUrl = URL.createObjectURL(file);
            
              const oldPic = form.values.mediaRecipes[index]?.mediaPath;
              if (oldPic && oldPic.startsWith('blob:')) {
                URL.revokeObjectURL(oldPic);
              }
            
              // Met à jour la prévisualisation + stocke le fichier pour l'envoi serveur
              form.setFieldValue(`mediaRecipes.${index}`, {
                ...form.values.mediaRecipes[index],
                mediaPath: objectUrl,
                file,
              });
            }}
            accept={[MIME_TYPES.jpeg, MIME_TYPES.png]}
            maxFiles={1}
            maxSize={5 * 1024 ** 2} // 5 MB
            multiple={false}
          >
            <div style={{ textAlign: 'center' }}>
              <IconPhoto size={40} />
              <p>Déposez une image ou cliquez pour sélectionner un fichier</p>
            </div>
          </Dropzone>
          {form.values.mediaRecipes[index].mediaPath && (
            <Box
              mt={10}
              style={{
                textAlign: 'center',
              }}
            >
              <img
                src={form.values.mediaRecipes[index].mediaPath}
                alt={`Preview Media ${index + 1}`}
                style={{
                  maxWidth: '100%',
                  maxHeight: 200,
                  borderRadius: 8,
                }}
              />
            </Box>
          )}
        </Box>
      ))}
    </>
  );
};

export function CreateRecipe() {

    const [, setRecipe] = useState<RecipeResponseDTO | null>(null);

    const [, setNotification] = useState<{ message: string; color?: string } | null>(null);
    const [countries, setCountries] = useState<{value: string, label: string}[]>([]);
    const [categories, setCategories] = useState<{value: string, label: string}[]>([]);
    const [ingredients, setIngredients] = useState<{value: string, label: string}[]>([]);
    const [tags, setTags] = useState<{value: string, label: string}[]>([]);
    const navigate = useNavigate();
    const { user, loading } = useAuth();

    const mediaIdRef = useRef(1);
    

    const form = useForm<RecipeFormValues>({
        initialValues: {
          name: '',
          description: '', 
          quantityPortion: 1, 
          preparationTime: 0, 
          cookingTime: 0, 
          userId: user ? user.id : 1, // Assurez-vous que l'utilisateur est connecté avant d'accéder à cette valeur
          categoryId: [], 
          ingredientId: [], 
          countryId: 1, 
          tagId: [], 
          steps: [{id: 0, name: '', description: ''}], 
          mediaRecipes: [{id: 0, name: '', description: '', mediaPath: '', cloudPath: ''}], 
        },
        validate: {
            name: (value) => (value.length < 3 ? 'Le nom de la recette doit avoir au moins 3 caractères' : null),
            description: (value) => (value.length < 3 ? 'La description de la recette doit avoir au moins 3 caractères' : null),
            quantityPortion: (value) => (value < 1 ? 'La quantité de portion doit avoir au moins 1' : null),
            preparationTime: (value) => (value < 0 ? 'Le temps de preparation doit avoir au moins 0' : null),
            cookingTime: (value) => (value < 0 ? 'Le temps de cuisson doit avoir au moins 0' : null),
        },
      });


          useEffect(() => {
            const fetchCountries = async () => {
              try {
                const data = await countryService.getAllCountries();
                const formattedCountries = data.map((country) => ({
                  value: country.id.toString(),
                  label: country.name,
                }));
                setCountries(formattedCountries);
              } catch (error) {
                console.error("Erreur de récupération des pays", error);
              }
            };

            const fetchCategories = async () => {
              try {
                const data = await categoryService.getAllCategories();
                const formattedCategories = data.map((category) => ({
                  value: category.id.toString(),
                  label: category.name,
                }));
                setCategories(formattedCategories);
              } catch (error) {
                console.error("Erreur de récupération des catégories", error);
              }
            };

            const fetchIngredients = async () => {
              try {
                const data = await ingredientService.getAllIngredients();
                const formattedIngredients = data.map((ingredient) => ({
                  value: ingredient.id.toString(),
                  label: ingredient.name,
                }));
                setIngredients(formattedIngredients);
              } catch (error) {
                console.error("Erreur de récupération des ingrédients", error);
              }
            };

            const fetchTags = async () => {
              try {
                const data = await tagService.getAllTags();
                const formattedTags = data.map((tag) => ({
                  value: tag.id.toString(),
                  label: tag.name,
                }));
                setTags(formattedTags);
              } catch (error) {
                console.error("Erreur de récupération des tags", error);
              }
            };

            fetchCountries();
            fetchCategories();
            fetchIngredients();
            fetchTags();
          }, []);


          const handleSubmit = async (values: RecipeFormValues) => {
            if (!user || !user.id) {
              setNotification({ message: 'Vous devez être connecté pour créer une recette.', color: 'red' });
              return;
            }
          
            // 1. Nettoyage des fichiers avant d'ajouter au JSON
            const cleanedMediaRecipes = values.mediaRecipes.map(({ ...rest }) => ({
              ...rest,
              mediaPath: "", // Champ vide ici, on envoie pas l'URL blob
            }));
          
            // 2. Construire l'objet DTO
            const preparedValues = {
              ...values,
              countryId: Number(values.countryId),
              categoryId: values.categoryId.map(Number),
              ingredientId: values.ingredientId.map(Number),
              tagId: values.tagId.map(Number),
              userId: user.id,
              steps: values.steps.map(({...step }) => step),
              mediaRecipes: cleanedMediaRecipes,
            };
          
    

            // 3. Préparer le FormData
            const formData = new FormData();

            const recipeBlob = new Blob([JSON.stringify(preparedValues)], {
              type: 'application/json'
            });
            formData.append("recipe", recipeBlob);
            
          
            // 4. Ajouter les fichiers (si présents)
            values.mediaRecipes.forEach((media) => {
              if (media.file instanceof File) {
                formData.append('mediaFiles', media.file);
              }
            });

            console.log("FormData contents:");
            for (const entry of formData.entries()) {
              console.log(entry[0], entry[1]);
            }
            
          
            try {
              const newRecipe = await recipeService.createRecipe(formData);
              setRecipe(newRecipe);
              form.reset();
              setNotification({ message: 'Recette créée avec succès !', color: 'green' });
              navigate(`/recipe/${newRecipe.id}`);
            } catch (error) {
              console.error(error);
              setNotification({ message: 'Erreur lors de la création', color: 'red' });
            }
          };
          

    return (
        <Box maw={600}  p="sm" mx={"auto"} mt="md">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput label="Nom de la recette" withAsterisk {...form.getInputProps('name')} />
            <Textarea label="Description" withAsterisk {...form.getInputProps('description')} />
            <NumberInput
              label="Portions"
              withAsterisk
              min={1}
              {...form.getInputProps('quantityPortion')}
            />
            <NumberInput
              label="Temps de préparation (min)"
              min={0}
              {...form.getInputProps('preparationTime')}
            />
            <NumberInput
              label="Temps de cuisson (min)"
              min={0}
              {...form.getInputProps('cookingTime')}
            />
  
            <Select
              label="Pays"
              data={countries}
              withAsterisk
              searchable
              {...form.getInputProps('countryId')}
            />
  
            <MultiSelect
              label="Catégories"
              data={categories}
              withAsterisk
              searchable
              {...form.getInputProps('categoryId')}
            />
  
            <MultiSelect
              label="Ingrédients"
              data={ingredients}
              withAsterisk
              searchable
              {...form.getInputProps('ingredientId')}
            />
  
            <MultiSelect
            label="Tags" 
            data={tags} 
            withAsterisk
            searchable
            {...form.getInputProps('tagId')} />

            <StepFields form={form} />

            <MediaFields form={form} mediaIdRef={mediaIdRef} />


            <Button variant="gradient" gradient={{ from: 'pink', to: 'yellow' }} mt={20} type="submit" disabled={loading} loaderProps={{ type: 'dots' }}>Créer la recette</Button>
          </Stack>
        </form>
      </Box>
    )
}
