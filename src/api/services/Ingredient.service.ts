import api from "../lib/axios";
import {
    CreateIngredientDTO,
    UpdateIngredientDTO,
    IngredientResponseDTO,
} from "../types/Ingredient.types";

class IngredientService {

    async createIngredient(data: CreateIngredientDTO): Promise<IngredientResponseDTO> {
        try {
            const response = await api.post<IngredientResponseDTO>("/ingredient/create", data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la création de l'ingredient", error);
            throw new Error("Erreur lors de la création de l'ingredient");
        }
    }

    async updateIngredient(id: number, data: UpdateIngredientDTO): Promise<IngredientResponseDTO> {
        try {
            const response = await api.put<IngredientResponseDTO>(`/ingredient/update/${id}`, data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la mise à jour de l'ingredient", error);
            throw new Error("Erreur lors de la mise à jour de l'ingredient");
        }
    }

    async getIngredientById(id: number): Promise<IngredientResponseDTO> {
        try {
            const response = await api.get<IngredientResponseDTO>(`/ingredient/${id}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de l'ingredient", error);
            throw new Error("Erreur lors de la récupération de l'ingredient");
        }
    }

    async getIngredientByName(name: string): Promise<IngredientResponseDTO[]> {
        try {
            const response = await api.get<IngredientResponseDTO[]>(`/ingredient/name?name=${encodeURIComponent(name)}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de l'ingredient", error);
            throw new Error("Erreur lors de la récupération de l'ingredient");
        }
    }

    async getAllIngredients(): Promise<IngredientResponseDTO[]> {    
        try {
            const response = await api.get<IngredientResponseDTO[]>("/ingredient/all");
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de toutes des ingredients", error);
            throw new Error("Erreur lors de la récupération de toutes des ingredients");
        }
    }

    async deleteIngredient(id: number): Promise<void> {
        try {
            await api.delete(`/ingredient/delete/${id}`);
        } catch (error) {
            console.error("Erreur lors de la suppression de l'ingredient", error);
            throw new Error("Erreur lors de la suppression de l'ingredient");
        }
    }

}

export const ingredientService = new IngredientService();