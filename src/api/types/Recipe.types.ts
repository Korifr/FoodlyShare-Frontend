import { User } from './User.types';
import { Rating } from './Rating.types';
import { Comment } from './Comment.types';
import { Category } from './Category.types';
import { Ingredient } from './Ingredient.types';
import { Country } from './Country.types';
import { Tag } from './Tag.types';
import { MediaRecipe } from './MediaRecipe.types';
import { Step } from './Step.types';
import { CreateStepDTO } from './Step.types';
import { CreateMediaRecipeDTO } from './MediaRecipe.types';
import { MediaRecipeResponseDTO } from './MediaRecipe.types';
import { StepResponseDTO } from './Step.types';


export interface Recipe {
    id: number;
    name: string;
    description: string;
    slug?: string;
    quantityPortion: number;
    preparationTime: number;
    cookingTime: number;
    averageRating: number; // BigDecimal => number
    isActive: boolean;
    createdAt?: string; // LocalDateTime => string (ISO date format)
    updatedAt?: string; // LocalDateTime => string (ISO date format)
    deleteAt?: string; // LocalDateTime => string (ISO date format)
    user: User; // Relation avec l'utilisateur
    rating?: Rating[]; // Relation avec les notes
    comment?: Comment[]; // Relation avec les commentaires
    mediaRecipe?: MediaRecipe[]; // Relation avec les médias
    step?: Step[]; // Relation avec les étapes
    categories?: Category[]; // Relation avec les catégories
    ingredients?: Ingredient[]; // Relation avec les ingrédients
    countries?: Country[]; // Relation avec les pays
    tags?: Tag[]; // Relation avec les tags
}

export interface CreateRecipeDTO {
    name: string;
    description: string;
    quantityPortion: number;
    preparationTime: number;
    cookingTime: number;
    userId: number;
    categoryId: number[];
    ingredientId: number[];
    countryId: number;
    tagId: number[];
    steps: CreateStepDTO[];
    mediaRecipes: CreateMediaRecipeDTO[];
}

export interface UpdateRecipeDTO {
    name?: string;
    description?: string;
    quantityPortion?: number;
    preparationTime?: number;
    cookingTime?: number;
    categoryId?: number[];
    ingredientId?: number[];
    countryId?: number;
    tagId?: number[];
    steps?: CreateStepDTO[];
    mediaRecipes?: CreateMediaRecipeDTO[];
}

export interface RecipeResponseDTO {
    id: number;
    name: string;
    description: string;
    quantityPortion: number;
    preparationTime: number;
    cookingTime: number;
    categories: string[];
    ingredients: string[];
    country: string;
    tags: string[];
    mediaRecipes: MediaRecipeResponseDTO[];
    steps: StepResponseDTO[];
    user: User;
    createdAt: string;
    averageRating: number;
    ratingCount: number;
    isActive: boolean;
}

