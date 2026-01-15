import {
    Avatar,
    Button,
    Container,
    Group,
    Text,
    Badge,
    Flex,
    Center,
    Tabs,
    SimpleGrid,
    LoadingOverlay,
    Card,
    Modal,
    TextInput,
    ActionIcon,
    Box,
    Slider,
} from '@mantine/core';
import { IconPhoto } from '@tabler/icons-react';
import classes from './UserProfile.module.css';
import {
    IconEdit,
    IconMessageCircle,
    IconSettings,
    IconSalad,
} from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { userService } from '../../api/services/User.service';
import { useAuth } from '../../api/hooks/useAuth';
import { UserResponseDTO } from '../../api/types';
import { RecipeResponseDTO } from '../../api/types/Recipe.types';
import { CommentResponseDTO } from '../../api/types/Comment.types';
import { CardRecipe } from '../CardRecipe/CardRecipe';
import { commentService } from '../../api/services/Comment.service';
import { zodResolver } from "@hookform/resolvers/zod";
import { updateUserFormData, UpdateUserFormData } from "../../api/lib/validations/FormSchemas"; 
import { useForm } from "react-hook-form";
import { Dropzone, MIME_TYPES } from '@mantine/dropzone';
import Cropper, { Area } from "react-easy-crop";
import { getCroppedImg } from "../../api/lib/cropImage";

type UserProfile = UserResponseDTO | NonNullable<ReturnType<typeof useAuth>['user']>;

export function UserProfile() {

    const { id } = useParams<{ id: string }>(); 
    const { user: currentUser } = useAuth();
    const isOwnProfile = !id; 

    const [comments, setComments] = useState<CommentResponseDTO[]>([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<UserProfile | null>(null);
    const [recipes, setRecipes] = useState<RecipeResponseDTO[]>([]);
    const [error, setError] = useState<string | null>(null);
    const baseUrl = import.meta.env.VITE_BASE_URL;
    const [openEditModal, setOpenEditModal] = useState(false);
    const [openAvatarModal, setOpenAvatarModal] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [croppedPreviewUrl, setCroppedPreviewUrl] = useState<string | null>(null);
    
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

    const onCropComplete = (_croppedArea: Area, croppedAreaPixels: Area) => {
        setCroppedAreaPixels(croppedAreaPixels);
    };
    

// dans ton composant
const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
} = useForm<UpdateUserFormData>({
    resolver: zodResolver(updateUserFormData(user?.id)), // Passe l'ID de l'utilisateur actuel pour l'exclusion
    mode: 'onBlur',
});

  // Préremplir le formulaire avec les données de l'utilisateur
useEffect(() => {
    if (!user) return;
    reset({
    username: user.username || '',
    name: user.name || '',
    firstName: user.firstName || '',
    email: user.email || '',
    });
}, [user, reset]);

const onSubmit = async (data: UpdateUserFormData) => {
    try {
    if (!user?.id) return;
    const updatedUser: UserResponseDTO = await userService.updateUser(user.id, data);
    setUser(prev => prev ? { ...prev, ...updatedUser } : updatedUser);
    setOpenEditModal(false);
    } catch (err) {
    console.error(err);
    }
};
    
    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true);
                setError(null);
                
                if (isOwnProfile) {
                    
                    if (currentUser) {
                        setUser(currentUser);
                    } else {
                        setError('Utilisateur non connecté');
                    }
                } else {
                    
                    const userData = await userService.getUserById(Number(id));
                    setUser(userData);
                }
            } catch (error) {
                console.error('Erreur lors du chargement de l\'utilisateur:', error);
                setError('Impossible de charger le profil utilisateur');
            } finally {
                setLoading(false);
            }
        };
        
        fetchUser();
    }, [id, isOwnProfile, currentUser]);

    useEffect(() => {
        const fetchRecipes = async () => {
            if (!user?.id) return;
            
            try {
                const data = await userService.recipeUser(user.id);
                setRecipes(data);
            } catch (err) {
                console.error('Erreur lors du chargement des recettes:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchRecipes();
    }, [user?.id]);

    useEffect(() => {
        const fetchComments = async () => {
            if (!user?.id) return;

            try {
                const data = await commentService.getCommentsByUserId(user.id);
                setComments(data);
            } catch (err) {
                console.error('Erreur lors du chargement des commentaires:', err);
            }
        };

        fetchComments();
    }, [user?.id]);

    const handleAvatarUpload = async () => {
        if (!selectedFile || !user?.id || !croppedAreaPixels) return;
        try {
            const croppedBlob = await getCroppedImg(selectedFile, croppedAreaPixels);
            const formData = new FormData();
            formData.append('file', croppedBlob);

            const updatedUser: UserResponseDTO = await userService.updateUserAvatar(user.id, formData);
            setUser({ ...user, cloudPathPhoto: updatedUser.cloudPathPhoto });

            setOpenAvatarModal(false);
            setSelectedFile(null);
            if (previewUrl) URL.revokeObjectURL(previewUrl);
            setPreviewUrl(null);
            if (croppedPreviewUrl) URL.revokeObjectURL(croppedPreviewUrl);
            setCroppedPreviewUrl(null);
        } catch (err) {
            console.error("Erreur lors de la mise à jour de l'avatar :", err);
        }
    };

    if (loading) {
        return (
            <Container size="md" py="xl" pos="relative" h={400}>
                <LoadingOverlay visible={loading} />
            </Container>
        );
    }

    if (error || !user) {
        return (
            <Container size="md" py="xl">
                <Text c="red" ta="center" size="lg">
                    {error || 'Utilisateur non trouvé'}
                </Text>
            </Container>
        );
    }

    return (
        <Container size="md" py="xl">
            <Group className={classes.groupProfile}>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                <Avatar 
                    src={user.cloudPathPhoto ? `${baseUrl}${user.cloudPathPhoto}` : "https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-7.png"} 
                    size={200} 
                    className={classes.avatar} 
                />
                {isOwnProfile && (
                    <ActionIcon
                    size={30}
                    color="orange"
                    variant="filled"
                    radius={"xl"}
                    style={{ position: 'absolute', bottom: 0, right: 0 }}
                    onClick={() => setOpenAvatarModal(true)}
                    >
                        <IconEdit size={24} />
                    </ActionIcon>
                )}
                </div>
                <Modal
                opened={openAvatarModal}
                onClose={() => {
                    setOpenAvatarModal(false);
                    if (previewUrl) URL.revokeObjectURL(previewUrl);
                    if (croppedPreviewUrl) URL.revokeObjectURL(croppedPreviewUrl);
                    setSelectedFile(null);
                    setPreviewUrl(null);
                    setCroppedPreviewUrl(null);
                }}
                title="Changer l'image de profil"
                centered
                >
                    <Dropzone
                        mt={20}
                        onDrop={(files) => {
                        if (files.length === 0) return;

                        const file = files[0];
                        const objectUrl = URL.createObjectURL(file);
                        if (previewUrl) URL.revokeObjectURL(previewUrl);
                            if (croppedPreviewUrl) URL.revokeObjectURL(croppedPreviewUrl);

                            setSelectedFile(file);
                            setPreviewUrl(objectUrl);
                            setCroppedPreviewUrl(null);
                        

                        // Nettoyer l'ancien blob si existant
                        if (selectedFile?.name) {
                            URL.revokeObjectURL(selectedFile as unknown as string);
                        }

                        setSelectedFile(file);
                        setPreviewUrl(objectUrl);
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

                    {previewUrl && (
                        <>
                        <Box mt={20} style={{ position: "relative", width: 300, height: 300, margin: "0 auto" }}>
                            <Cropper
                                image={previewUrl}
                                crop={crop}
                                zoom={zoom}
                                aspect={1}
                                cropShape='round'
                                onCropChange={setCrop}
                                onZoomChange={setZoom}
                                onCropComplete={onCropComplete}
                            />
                        </Box>
                        <Box mt={10}>
                            <Slider
                                value={zoom}
                                min={1}
                                max={3}
                                step={0.01}
                                onChange={setZoom}
                                label={(val) => `${Math.round(val * 100)}%`}
                            />
                        </Box>
                    </>
                    )}

                    <Group mt="md" justify='flex-end'>
                        <Button
                        variant="gradient"
                        gradient={{ from: 'pink', to: 'yellow' }}
                        onClick={handleAvatarUpload}
                        disabled={!selectedFile}
                        >
                        Enregistrer
                        </Button>
                    </Group>
                </Modal>
                <Flex direction="column" gap={10} className={classes.infoProfile}>
                    <div className={classes.avatar}>
                        <Badge color='green' size='md'>Membre</Badge>
                    </div>
                    <Text 
                        fw={700} 
                        className={classes.username} 
                        variant="gradient" 
                        gradient={{ from: 'pink', to: 'yellow' }}
                    >
                        {user.username}
                    </Text>
                    
                    {/* Bouton de modification mobile - visible seulement sur son propre profil */}
                    {isOwnProfile && (
                        <Button 
                            variant="gradient" 
                            gradient={{ from: 'pink', to: 'yellow' }} 
                            radius={"xl"} 
                            justify="center" 
                            className={classes.buttonMobile}
                        >
                            <Center>
                                <IconEdit size={24} />
                            </Center>
                        </Button>
                    )}
                    
                    <div className={classes.textInfo}>
                        <Text c="dimmed" size='lg'>Email: {user.email}</Text>
                        <Text c="dimmed" size='lg'>Prénom: {user.firstName ?? 'Inconnu'}</Text>
                        {user.description && (
                            <Text c="dimmed" size='lg'>Description: {user.description}</Text>
                        )}
                    </div>
                </Flex>
                
                {/* Bouton de modification desktop - visible seulement sur son propre profil */}
                {isOwnProfile && (
                    <div className={classes.editButton}>
                        <Button size="md" variant="gradient" gradient={{ from: 'pink', to: 'yellow' }} onClick={() => setOpenEditModal(true)}>
                            <IconEdit size={20} stroke={1.5} />
                            Modifier le profil
                        </Button>
                    </div>
                )}
                <Modal opened={openEditModal} onClose={() => setOpenEditModal(false)} title="Modifier le profil" centered>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <TextInput
                            label="Nom d'utilisateur"
                            {...register("username")}
                            error={errors.username?.message}
                            required
                        />
                        <TextInput
                            label="Nom"
                            {...register("name")}
                            error={errors.name?.message}
                        />
                        <TextInput
                            label="Prénom"
                            {...register("firstName")}
                            error={errors.firstName?.message}
                        />
                        <TextInput
                            label="Email"
                            {...register("email")}
                            error={errors.email?.message}
                        />
                        <Group mt="md" justify="flex-end">
                        <Button type="submit" variant="gradient" gradient={{ from: 'pink', to: 'yellow' }} >
                            Enregistrer
                        </Button>
                        </Group>
                    </form>
                </Modal>
            </Group>

            <Group mt="xl">
                <Tabs color="orange" variant="pills" radius="md" defaultValue="gallery" w={"100%"}>
                    <Tabs.List grow justify="center" mt="xl">
                        <Tabs.Tab value="gallery" leftSection={<IconSalad size={24}/>}>
                            Recettes ({recipes.length})
                        </Tabs.Tab>
                        <Tabs.Tab value="messages" leftSection={<IconMessageCircle size={24} />}>
                            Commentaires
                        </Tabs.Tab>
                        {/* Onglet informations personnelles visible seulement sur son propre profil */}
                        {isOwnProfile && (
                            <Tabs.Tab value="settings" leftSection={<IconSettings size={24}/>} className={classes.infoProfileMobile}>
                                Information Personnelle
                            </Tabs.Tab>
                        )}
                    </Tabs.List>

                    <Tabs.Panel mt="xl" value="gallery">
                        {recipes.length > 0 ? (
                            <SimpleGrid className={classes.simpleGrid}>
                                {recipes.map((recipe) => (
                                    <CardRecipe
                                        key={recipe.id}
                                        title={recipe.name}
                                        image={
                                            recipe.mediaRecipes?.[0]?.cloudPath
                                                ? `${baseUrl}${recipe.mediaRecipes[0].cloudPath}`
                                                : '/placeholder.jpg'
                                        }
                                        categories={recipe.categories}
                                        country={recipe.country}
                                        author={{
                                            name: user.username,
                                            avatar: user.cloudPathPhoto ? `${baseUrl}${user.cloudPathPhoto}` : "https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-7.png",
                                            link: isOwnProfile ? '/me' : `/profile/${user.id}`,
                                        }}
                                        postedAt={recipe.createdAt}
                                        rating={recipe.averageRating}
                                        ratingCount={recipe.ratingCount}
                                    />
                                ))}
                            </SimpleGrid>
                        ) : (
                            <Text ta="center" c="dimmed" size="lg" mt="xl">
                                {isOwnProfile ? 'Vous n\'avez pas encore créé de recettes' : 'Aucune recette publiée'}
                            </Text>
                        )}
                    </Tabs.Panel>

                    <Tabs.Panel mt="xl" value="messages">
                        {comments.length > 0 ? (
                            <Flex direction="column" gap="md">
                            {comments.map((comment) => (
                                <Card key={comment.id} shadow="xs" padding="md" radius="md" withBorder>
                                <Text fw={500}>{comment.recipe} de {comment.user.username}</Text>
                                <Text size="sm" c="dimmed">{comment.content}</Text>
                                <Text size="xs" c="gray">
                                    Posté le {new Date(comment.createdAt).toLocaleDateString('fr-FR')}
                                </Text>
                                </Card>
                            ))}
                            </Flex>
                        ) : (
                            <Text ta="center" c="dimmed" size="lg">
                            {isOwnProfile
                                ? "Vous n’avez pas encore écrit de commentaires"
                                : "Aucun commentaire trouvé"}
                            </Text>
                        )}
                    </Tabs.Panel>

                    {/* Onglet settings visible seulement pour son propre profil */}
                    {isOwnProfile && (
                        <Tabs.Panel mt="xl" value="settings" className={classes.infoProfileMobile}>
                            <Flex direction="column" gap="md">
                                <Text c="dimmed" size='lg'>Nom: {user.name || 'Non renseigné'}</Text>
                                <Text c="dimmed" size='lg'>Prénom: {user.firstName || 'Non renseigné'}</Text>
                                <Text c="dimmed" size='lg'>Email: {user.email}</Text>
                                <Text c="dimmed" size='lg'>Nom d'utilisateur: {user.username}</Text>
                                {user.createdAt && (
                                    <Text c="dimmed" size='lg'>
                                        Membre depuis: {new Date(user.createdAt).toLocaleDateString('fr-FR')}
                                    </Text>
                                )}
                            </Flex>
                        </Tabs.Panel>
                    )}
                </Tabs>
            </Group>
        </Container>
    );
}