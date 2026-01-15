import api from "../lib/axios";
import { RecipeResponseDTO } from "../types";
import {
    UserResponseDTO,
    UpdateUserDTO,
    UpdateUserRoleDTO,
} from "../types/User.types";

class UserService {


    async updateUser(id: number, data: UpdateUserDTO): Promise<UserResponseDTO> {
        try {
            const response = await api.put<UserResponseDTO>(`/user/me/update/${id}`, data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la mise à jour du user", error);
            throw new Error("Erreur lors de la mise à jour du user");
        }
    }

    async updateUserStatus(id: number, status: string): Promise<UserResponseDTO> {
        try {
            const response = await api.put<UserResponseDTO>(`/user/update-status/${id}`, { status });
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la mise à jour du status", error);
            throw new Error("Erreur lors de la mise à jour du status");
        }
    }

    async updateUserRole(id: number, dto: UpdateUserRoleDTO): Promise<UserResponseDTO> {
        try {
            const response = await api.put<UserResponseDTO>(`/user/update-role/${id}`, dto );
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la mise à jour du role", error);
            throw new Error("Erreur lors de la mise à jour du role");
        }
    }

    async updateUserAvatar(id: number, formData: FormData): Promise<UserResponseDTO> {
        try {
            const response = await api.put<UserResponseDTO>(`/user/me/${id}/update-avatar`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            return response.data;
        } catch (error) {
            console.error("Erreur lors de la mise à jour de l'avatar", error);
            throw new Error("Erreur lors de la mise à jour de l'avatar");
        }
    }

    async getUserById(id: number): Promise<UserResponseDTO> {
        try {
            const response = await api.get<UserResponseDTO>(`/user/${id}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération du user", error);
            throw new Error("Erreur lors de la récupération du user");
        }
    }

    async getUserByName(name: string): Promise<UserResponseDTO[]> {
        try {
            const response = await api.get<UserResponseDTO[]>(`/user/name?name=${encodeURIComponent(name)}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération du user", error);
            throw new Error("Erreur lors de la récupération du user");
        }
    }

    async getAllUsers(): Promise<UserResponseDTO[]> {    
        try {
            const response = await api.get<UserResponseDTO[]>("/user/all");
            console.log("🚀 ~ UserService ~ getAllUsers ~ response:", response)
            
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de toutes les unités de mesure", error);
            throw new Error("Erreur lors de la récupération de toutes les unités de mesure");
        }
    }

    async deleteUser(id: number): Promise<void> {
        try {
            await api.delete(`/user/delete/${id}`);
        } catch (error) {
            console.error("Erreur lors de la suppression du user", error);
            throw new Error("Erreur lors de la suppression du user");
        }
    }

    async recipeUser(userId: number): Promise<RecipeResponseDTO[]> {
        try {
            const response = await api.get<RecipeResponseDTO[]>(`recipe/user/${userId}`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des recettes", error);
            throw new Error("Erreur lors de la récupération des recettes");
        }
    }

    async getCurrentUser(): Promise<UserResponseDTO | null> {
        try {
            const response = await api.get<UserResponseDTO>("/user/me");
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération de l'utilisateur actuel", error);
            return null; // Retourne null si l'utilisateur n'est pas connecté ou en cas d'erreur
        }
    }

    async isUsernameTaken(username: string, currentUserId?: number): Promise<boolean> {
        try {
            const users = await this.getAllUsers();
            return users.some(user => user.username === username && user.id !== currentUserId);
        } catch (error) {
            console.error("Erreur lors de la vérification du nom d'utilisateur", error);
            return false;
        }
    }
}

export const userService = new UserService();