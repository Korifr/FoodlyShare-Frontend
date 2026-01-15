import api from "../lib/axios";
import {
    CreateTagDTO,
    UpdateTagDTO,
    TagResponseDTO,
} from "../types/Tag.types";

class TagService {

    async createTag(data: CreateTagDTO): Promise<TagResponseDTO> {
        try {
            const response = await api.post<TagResponseDTO>("/tag/create", data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la création du tag", error);
            throw new Error("Erreur lors de la création du tag");
        }
    }

    async updateTag(id: number, data: UpdateTagDTO): Promise<TagResponseDTO> {
        try {
            const response = await api.put<TagResponseDTO>(`/tag/update/${id}`, data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la mise à jour du tag", error);
            throw new Error("Erreur lors de la mise à jour du tag");
        }
    }

    async getTagById(id: number): Promise<TagResponseDTO> {
        try {
            const response = await api.get<TagResponseDTO>(`/tag/${id}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération du tag", error);
            throw new Error("Erreur lors de la récupération du tag");
        }
    }

    async getTagByName(name: string): Promise<TagResponseDTO[]> {
        try {
            const response = await api.get<TagResponseDTO[]>(`/tag/name?name=${encodeURIComponent(name)}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération du tag", error);
            throw new Error("Erreur lors de la récupération du tag");
        }
    }

    async getAllTags(): Promise<TagResponseDTO[]> {    
        try {
            const response = await api.get<TagResponseDTO[]>("/tag/all");
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de toutes les unités de mesure", error);
            throw new Error("Erreur lors de la récupération de toutes les unités de mesure");
        }
    }

    async deleteTag(id: number): Promise<void> {
        try {
            await api.delete(`/tag/delete/${id}`);
        } catch (error) {
            console.error("Erreur lors de la suppression du tag", error);
            throw new Error("Erreur lors de la suppression du tag");
        }
    }

}

export const tagService = new TagService();