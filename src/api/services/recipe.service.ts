import api from "../lib/axios";
import {
    UpdateRecipeDTO,
    RecipeResponseDTO,
} from "../types/Recipe.types";

class RecipeService {

    async createRecipe(data: FormData): Promise<RecipeResponseDTO> {
        try {
            const response = await api.post<RecipeResponseDTO>(`/recipe/create`, data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la création de la recette", error);
            throw new Error("Erreur lors de la création de la recette");
        }
    }

    async updateRecipe(id: number, data: UpdateRecipeDTO): Promise<RecipeResponseDTO> {
        try {
            const response = await api.put<RecipeResponseDTO>(`/recipe/update/${id}`, data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la mise à jour de la recette", error);
            throw new Error("Erreur lors de la mise à jour de la recette");
        }
    }

    async getRecipeById(id: number): Promise<RecipeResponseDTO> {
        try {
            const response = await api.get<RecipeResponseDTO>(`/recipe/${id}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de la recette", error);
            throw new Error("Erreur lors de la récupération de la recette");
        }
    }

    async getRecipesByName(name: string): Promise<RecipeResponseDTO[]> {
        try {
            const response = await api.get<RecipeResponseDTO[]>(`/recipe/name?name=${encodeURIComponent(name)}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des recettes", error);
            throw new Error("Erreur lors de la récupération des recettes");
        }
    }

    async getAllRecipes(): Promise<RecipeResponseDTO[]> {
        try {
            const response = await api.get<RecipeResponseDTO[]>(`/recipe/all`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des recettes", error);
            throw new Error("Erreur lors de la récupération des recettes");
        }
    }


    async getRecipesByUserId(userId: number): Promise<RecipeResponseDTO[]> {
        try {
            const response = await api.get<RecipeResponseDTO[]>(`/recipe/user/${userId}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des recettes", error);
            throw new Error("Erreur lors de la récupération des recettes");
        }
    }

    async getRecipesByCategoryId(categoryId: number): Promise<RecipeResponseDTO[]> {
        try {
            const response = await api.get<RecipeResponseDTO[]>(`/recipe/category/${categoryId}`);            
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des recettes", error);
            throw new Error("Erreur lors de la récupération des recettes");
        }
    }

    async getRecipesByIngredientId(ingredientId: number): Promise<RecipeResponseDTO[]> {
        try {
            const response = await api.get<RecipeResponseDTO[]>(`/recipe/ingredient/${ingredientId}`);            
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des recettes", error);
            throw new Error("Erreur lors de la récupération des recettes");
        }
    }

    async getRecipesByCountryId(countryId: number): Promise<RecipeResponseDTO[]> {
        try {
            const response = await api.get<RecipeResponseDTO[]>(`/recipe/country/${countryId}`);            
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des recettes", error);
            throw new Error("Erreur lors de la récupération des recettes");
        }
    }

    async getRecipesByTagId(tagId: number): Promise<RecipeResponseDTO[]> {
        try {
            const response = await api.get<RecipeResponseDTO[]>(`/recipe/tag?tag=${encodeURIComponent(tagId)}`);            
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des recettes", error);
            throw new Error("Erreur lors de la récupération des recettes");
        }
    }

    async deleteRecipe(id: number): Promise<void> {
        try {
            await api.delete(`/recipe/delete/${id}`);
        } catch (error) {
            console.error("Erreur lors de la suppression de la recette", error);
            throw new Error("Erreur lors de la suppression de la recette");
        }
    }

    async restoreRecipe(id: number): Promise<void> {
        try {
            await api.put(`/recipe/restore/${id}`);
        } catch (error) {
            console.error("Erreur lors de la restauration de la recette", error);
            throw new Error("Erreur lors de la restauration de la recette");
        }
    }

    async setRecipeIsActive(id: number, isActive: boolean): Promise<RecipeResponseDTO> {
        try {
            const response = await api.patch<RecipeResponseDTO>(`/recipe/${id}/activate`, null, {params:{ isActive } });
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la mise à jour du statut actif de la recette", error);
            throw new Error("Erreur lors de la mise à jour du statut actif de la recette");
        }
    }

    async getAllRecipesIncludingInactive(): Promise<RecipeResponseDTO[]> {
        try {
            const response = await api.get<RecipeResponseDTO[]>(`/recipe/admin/all`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des recettes", error);
            throw new Error("Erreur lors de la récupération des recettes");
        }
    }
}

export const recipeService = new RecipeService();