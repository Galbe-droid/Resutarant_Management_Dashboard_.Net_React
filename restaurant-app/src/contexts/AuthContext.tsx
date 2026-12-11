import type {LoginRequest} from "../types/user/LoginRequest.ts";
import {createContext} from "react";
import type {User} from "../types/user/User.ts";

interface AuthContextType {
    userInfo: User | null;
    accessToken: string | null;
    isAuthenticated: boolean;
    refreshToken: string | null;
    login: (data: LoginRequest) => Promise<boolean>;
    logout: () => Promise<void>;
    hasRole: (role: string) => boolean;
}

export const AuthContext = createContext<AuthContextType>(
    {} as AuthContextType
);