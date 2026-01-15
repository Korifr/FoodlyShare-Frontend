import { MeasuringUnit } from './MeasuringUnit.types';

export interface Ingredient {
    id: number;
    name: string;
    description: string;
    createdAt?: string;
    updatedAt?: string;
    measuringUnitId: number[];
}

export interface CreateIngredientDTO {
    name: string;
    description: string;
    measuringUnitId: number[];
}

export interface UpdateIngredientDTO {
    name?: string;
    description?: string;
    measuringUnitId?: number[];
}

export interface IngredientResponseDTO {
    id: number;
    name: string;
    description: string;
    measuringUnits: MeasuringUnit[];
}