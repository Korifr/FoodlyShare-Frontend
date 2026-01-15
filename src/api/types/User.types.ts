import { Recipe } from './Recipe.types';
import { Rating } from './Rating.types';
import { Comment } from './Comment.types';
import { StatusEnum } from './enum/statusEnum.types';
import { RoleEnum } from './enum/roleEnum.types';

export interface User {
    id: number; // ID unique de l'utilisateur
    username: string; // Nom d'utilisateur
    name: string; // Nom de famille
    firstName: string; // Prénom
    email: string; // Adresse email
    password: string; // Mot de passe (non exposé côté frontend)
    description?: string; // Description optionnelle
    photoPath?: string; // URL de la photo de profil
    cloudPathPhoto?: string; // Chemin cloud de la photo de profil
    status: StatusEnum; // Statut de l'utilisateur (enum)
    createdAt?: string; // Date de création (ISO format)
    updatedAt?: string; // Date de mise à jour (ISO format)
    deleteAt?: string; // Date de suppression (ISO format)
    refreshTokenId?: string; // ID du token de rafraîchissement
    refreshTokenExpiration?: string; // Date d'expiration du token de rafraîchissement (ISO format)
    roles: string[]; // Rôle associé à l'utilisateur
    recipes?: Recipe[]; // Liste des recettes associées
    ratings?: Rating[]; // Liste des notes associées
    comments?: Comment[]; // Liste des commentaires associés
}

export interface RegisterData {
    username: string;
    email: string;
    password: string;
}

export interface LoginCredentials {
    identifier: string; // Peut être le nom d'utilisateur ou l'email
    password: string;
}


export interface LoginResponse {
    access_token: string;
    expires_in: number;
    user_info: User;
}

export interface UpdateUserDTO {
    username?: string;
    email?: string;
    name?: string;
    firstName?: string;
    password?: string;
}

export interface UserResponseDTO {
    id: number;
    username: string;
    email: string;
    password: string;
    name: string;
    firstName: string;
    description: string;
    photoPath: string;
    cloudPathPhoto: string;
    status: StatusEnum;
    roles: RoleEnum[];
    createdAt: string;
    updatedAt: string;
    deleteAt: string;
}

export interface ActivateAccountDTO {
    success: boolean;
    message: string;
}

export interface UpdateUserRoleDTO {
    role: RoleEnum;
}

export interface UpdateUserAvatarDTO {
    id: number;
    username: string;
    photoPath: string;
    cloudPathPhoto: string;
    avatarFile?: File;
}
