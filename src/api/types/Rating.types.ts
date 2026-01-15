import { Recipe } from './Recipe.types';
import { User } from './User.types';

export interface Rating {
    id: number;
    rate: number;
    createdAt?: string;
    updatedAt?: string;
    recipe: Recipe;
    user: User;
}

export interface CreateRatingDTO {
    rate: number;
    userId: number;
}

export interface UpdateRatingDTO {
    rate?: number;
    userId?: number;
}

export interface RatingResponseDTO {
    id: number;
    rate: number;
    recipeName: string;
    userName: string;
}
