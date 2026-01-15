import api from "../lib/axios";
import {
    LoginCredentials,
    LoginResponse,
    RegisterData,
    User,
} from "../types/User.types";


class AuthService {

    async register(data: RegisterData): Promise<User> {
        try {
            const response = await api.post<User>("/auth/signup", data);
            console.log("Réponse complète du backend :", response);
            console.log("Data de la réponse :", response.data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de l'inscription", error);
            throw new Error("Erreur lors de l'inscription");
        }
    }

    async login(data: LoginCredentials): Promise<LoginResponse> {
        try {
            const response = await api.post<LoginResponse>("/auth/login", data);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la connexion", error);
            throw new Error("Erreur lors de la connexion");
        }
    }

    async logout(): Promise<void> {
        try {
            await api.post("/auth/logout");
        } catch (error) {
            console.error("Erreur lors de la déconnexion", error);
            throw new Error("Erreur lors de la déconnexion");
        }
    }

    async getProfile(): Promise<User> {
        try {
            const response = await api.get<User>("/user/me");
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la connexion", error);
            throw new Error("Erreur lors de la connexion");
        }
    }

    async forgotPassword(email: string): Promise<string> {
        try {
            const response = await api.post("/auth/forgot-password", { email });
            // Retourne le message de succès du backend
            return response.data.message || "Lien de réinitialisation envoyé !";
        } catch (error) {
            console.error("Erreur lors de la demande de réinitialisation du mot de passe", error);
            // Tu peux récupérer le message d'erreur du backend si dispo
            throw new Error("Erreur lors de la demande de réinitialisation du mot de passe");
        }
    }

    async resetPassword(token: string, newPassword: string, confirmPassword: string): Promise<string> {
        try {
            const response = await api.post("/auth/reset-password", { token, newPassword, confirmPassword });
            return response.data.message || "Mot de passe réinitialisé avec succès !";
        } catch (error) {
            console.error("Erreur lors de la réinitialisation du mot de passe", error);
            throw new Error("Erreur lors de la réinitialisation du mot de passe");
        }
    }

    async activateAccount(token: string): Promise<{ success: boolean; message: string }> {
        try {
            const response = await api.post<{ success: boolean; message: string }>("/auth/activate", { token });
            return response.data;
        } catch (error) {
            console.error("Erreur lors de l'activation du compte", error);
            throw new Error("Erreur lors de l'activation du compte");
        }
    }

}

export default new AuthService();