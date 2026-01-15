import { Recipe } from "./Recipe.types";

export interface Step {
    id: number;
    name: string;
    description: string;
    recipe: Recipe;
}

export interface CreateStepDTO {
    name: string;
    description: string;
}

export interface UpdateStepDTO {
    name?: string;
    description?: string;
}

export interface StepResponseDTO {
    id: number;
    name: string;
    description: string;
    recipeName: string;
}