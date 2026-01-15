import React, {useState, useEffect } from "react";
import AuthService from "../services/Auth.service";
import { AuthContext } from "./AuthContext";
import type { User, LoginCredentials, RegisterData, LoginResponse } from "../types"; 
import api from "../lib/axios";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [jwtToken, setJwtToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
  
  // --- Fonction pour récupérer le profil et gérer les erreurs ---
  const fetchProfile = async () => {
    try {
      const profile = await AuthService.getProfile();
      setUser(profile);
    } catch (err) {
      console.error("Impossible de récupérer le profil :", err);
      // On ne supprime pas le token ici, on considère que l'utilisateur reste connecté
      setUser(null);
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("jwtToken");
      if (token) {
        setJwtToken(token);
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

        try {
          await fetchProfile(); // On récupère le profil
        } catch (err) {
          console.error("Erreur lors du fetch initial du profil :", err);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);
  
  
  const login = async (data: LoginCredentials) => {
    setLoading(true);
    try {
        const response: LoginResponse = await AuthService.login(data);
        setUser(response.user_info);
        setJwtToken(response.access_token);
        localStorage.setItem("jwtToken", response.access_token);
        api.defaults.headers.common['Authorization'] = `Bearer ${response.access_token}`;
        return response;
    } catch (error) {
        console.error("Erreur lors de la connexion", error);
        throw error;
    } finally {
        setLoading(false);
    }
  };
  
  const register = async (data: RegisterData): Promise<User> => {
    setLoading(true);
    try {
        const user = await AuthService.register(data); // renvoie déjà un User
        setUser(user); // on stocke l'utilisateur dans le state
        return user;    // on renvoie l'utilisateur pour le formulaire
    } catch (error) {
        console.error("Erreur lors de l'inscription", error);
        throw error;
    } finally {
        setLoading(false);
    }
  };
  
  
  const logout = async () => {
    setLoading(true);
    try {
        await AuthService.logout();
        setUser(null);
        setJwtToken(null);
        localStorage.removeItem("jwtToken");
        delete api.defaults.headers.common['Authorization'];
    } catch (error) {
        console.error("Erreur lors de la déconnexion", error);
        throw error;
    } finally {
        setLoading(false);
    }
  };
  
  const refreshProfile = async () => {
    setLoading(true);
    try {
        const profile = await AuthService.getProfile(); // Passe le token à getProfile
        setUser(profile);
    } catch (error) {
        console.error("Erreur lors de la récupération du profil", error);
        throw error;
    } finally {
        setLoading(false);
    }
  };
  
  const value = { user, jwtToken, loading, login, register, logout, refreshProfile };
  
  return (
    <AuthContext.Provider value={value}>
        {children}
    </AuthContext.Provider>
  );
  };