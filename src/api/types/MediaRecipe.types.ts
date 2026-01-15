import { Recipe } from './Recipe.types';

export interface MediaRecipe {
    id: number;
    name: string;
    description: string;
    mediaPath: string;
    cloudPath: string;
    createdAt?: string;
    updatedAt?: string;
    deleteAt?: string;
    recipe: Recipe;
}

export interface CreateMediaRecipeDTO {
    name: string;
    description: string;
    mediaPath?: string;
    cloudPath?: string;
    mediaFile?: File; // Utilisé pour l'upload de fichier
}

export interface UpdateMediaRecipeDTO {
    name?: string;
    description?: string;
    mediaPath?: string;
    cloudPath?: string;
}

export interface MediaRecipeResponseDTO {
    id: number;
    name: string;
    description: string;
    mediaPath: string;
    cloudPath: string;
    recipeName: string;
}