import api from "../lib/axios";
import {
    CreateCommentDTO,
    UpdateCommentDTO,
    CommentResponseDTO,
} from "../types/Comment.types";

class CommentService {

    async createComment(recipeId: number, data: CreateCommentDTO): Promise<CommentResponseDTO> {
        try {
            const response = await api.post<CommentResponseDTO>(`/comment/create/${recipeId}`, data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la création du commentaire", error);
            throw new Error("Erreur lors de la création du commentaire");
        }
    }

    async updateComment(id: number, recipeId: number, data: UpdateCommentDTO): Promise<CommentResponseDTO> {
        try {
            const response = await api.put<CommentResponseDTO>(`/comment/update/${id}/${recipeId}`, data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la mise à jour du commentaire", error);
            throw new Error("Erreur lors de la mise à jour du commentaire");
        }
    }

    async getCommentById(id: number): Promise<CommentResponseDTO> {
        try {
            const response = await api.get<CommentResponseDTO>(`/comment/${id}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération du commentaire", error);
            throw new Error("Erreur lors de la récupération du commentaire");
        }
    }

    async getAllCommentsByRecipeId(recipeId: number): Promise<CommentResponseDTO[]> {
        try {
            const response = await api.get<CommentResponseDTO[]>(`/comment/all/recipe/${recipeId}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des commentaires", error);
            throw new Error("Erreur lors de la récupération des commentaires");
        }

    }

    async getCommentsByUserId(userId: number): Promise<CommentResponseDTO[]> {
        try {   
            const response = await api.get<CommentResponseDTO[]>(`/comment/all/user/${userId}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des commentaires", error);
            throw new Error("Erreur lors de la récupération des commentaires");
        }

    }

    async getCommentsByName(name: string): Promise<CommentResponseDTO[]> {
        try {
            const response = await api.get<CommentResponseDTO[]>(`/comment/search/name/${encodeURIComponent(name)}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des commentaires", error);
            throw new Error("Erreur lors de la récupération des commentaires");
        }

    }

    async getAllComments(): Promise<CommentResponseDTO[]> {
        try {
            const response = await api.get<CommentResponseDTO[]>(`/comment/all`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des commentaires", error);
            throw new Error("Erreur lors de la récupération des commentaires");
        }
    }

    async deleteComment(id: number): Promise<void> {
        try {
            await api.delete(`/comment/delete/${id}`);
        } catch (error) {
            console.error("Erreur lors de la suppression du commentaire", error);
            throw new Error("Erreur lors de la suppression du commentaire");
        }
    }

}

export const commentService = new CommentService();