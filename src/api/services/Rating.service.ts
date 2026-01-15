import api from "../lib/axios";
import {
    CreateRatingDTO,
    UpdateRatingDTO,
    RatingResponseDTO,
} from "../types/Rating.types";

class RatingService {

    async createRating(recipeId: number, data: CreateRatingDTO): Promise<RatingResponseDTO> {
        try {
            const response = await api.post<RatingResponseDTO>(`/rating/create/${recipeId}`, data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la création de la note", error);
            throw new Error("Erreur lors de la création de la note");
        }
    }

    async updateRating(id: number, data: UpdateRatingDTO): Promise<RatingResponseDTO> {
        try {
            const response = await api.put<RatingResponseDTO>(`/rating/update/${id}`, data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la mise à jour de la note", error);
            throw new Error("Erreur lors de la mise à jour de la note");
        }
    }

    async getRatingById(id: number): Promise<RatingResponseDTO> {
        try {
            const response = await api.get<RatingResponseDTO>(`/rating/${id}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de la note", error);
            throw new Error("Erreur lors de la récupération de la note");
        }
    }

    async getRatingByName(name: string): Promise<RatingResponseDTO[]> {
        try {
            const response = await api.get<RatingResponseDTO[]>(`/rating/name?name=${encodeURIComponent(name)}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de la note", error);
            throw new Error("Erreur lors de la récupération de la note");
        }
    }

    async getAllCategories(): Promise<RatingResponseDTO[]> {    
        try {
            const response = await api.get<RatingResponseDTO[]>("/rating/all");
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de toutes les notes", error);
            throw new Error("Erreur lors de la récupération de toutes les notes");
        }
    }

    async deleteRating(id: number): Promise<void> {
        try {
            await api.delete(`/rating/delete/${id}`);
        } catch (error) {
            console.error("Erreur lors de la suppression de la note", error);
            throw new Error("Erreur lors de la suppression de la note");
        }
    }

}

export const ratingService = new RatingService();