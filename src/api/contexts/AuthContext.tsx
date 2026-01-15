import type { User, LoginCredentials, RegisterData, LoginResponse } from "../types"; 
import { createContext } from "react";

export interface AuthContextProps {
  user: User | null;
  jwtToken: string | null;
  loading: boolean;
  login: (data: LoginCredentials) => Promise<LoginResponse>;
  register: (data: RegisterData) => Promise<User>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

// Crée le contexte
export const AuthContext = createContext<AuthContextProps | undefined>(undefined);
