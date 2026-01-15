import { User } from './User.types';
import { Recipe } from './Recipe.types';

export interface Comment {
    id: number;
    name: string;
    content: string;
    createdAt?: string;
    updatedAt?: string;
    deleteAt?: string;
    recipe: Recipe;
    user: User;
}

export interface CreateCommentDTO {
    name: string;
    content: string;
    userId: number;
}

export interface UpdateCommentDTO {
    name?: string;
    content?: string;
    userId?: number;
}

export interface CommentResponseDTO {
    id: number;
    name: string;
    content: string;
    createdAt: string;
    recipe: string;
    user: User;
}