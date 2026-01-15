import api from "../lib/axios";
import {
    CreateCategoryDTO,
    UpdateCategoryDTO,
    CategoryResponseDTO,
} from "../types/Category.types";

class CategoryService {

    async createCategory(data: CreateCategoryDTO): Promise<CategoryResponseDTO> {
        try {
            const response = await api.post<CategoryResponseDTO>("/category/create", data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la création de la categorie", error);
            throw new Error("Erreur lors de la création de la categorie");
        }
    }

    async updateCategory(id: number, data: UpdateCategoryDTO): Promise<CategoryResponseDTO> {
        try {
            const response = await api.put<CategoryResponseDTO>(`/category/update/${id}`, data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la mise à jour de la categorie", error);
            throw new Error("Erreur lors de la mise à jour de la categorie");
        }
    }

    async getCategoryById(id: number): Promise<CategoryResponseDTO> {
        try {
            const response = await api.get<CategoryResponseDTO>(`/category/${id}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de la categorie", error);
            throw new Error("Erreur lors de la récupération de la categorie");
        }
    }

    async getCategoryByName(name: string): Promise<CategoryResponseDTO[]> {
        try {
            const response = await api.get<CategoryResponseDTO[]>(`/category/name?name=${encodeURIComponent(name)}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de la categorie", error);
            throw new Error("Erreur lors de la récupération de la categorie");
        }
    }

    async getAllCategories(): Promise<CategoryResponseDTO[]> {    
        try {
            const response = await api.get<CategoryResponseDTO[]>("/category/all");
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de toutes les categories", error);
            throw new Error("Erreur lors de la récupération de toutes les categories");
        }
    }

    async deleteCategory(id: number): Promise<void> {
        try {
            await api.delete(`/category/delete/${id}`);
        } catch (error) {
            console.error("Erreur lors de la suppression de la categorie", error);
            throw new Error("Erreur lors de la suppression de la categorie");
        }
    }

}

export const categoryService = new CategoryService();