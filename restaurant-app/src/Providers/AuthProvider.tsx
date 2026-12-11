import {type ReactNode, useState} from "react";
import {AuthContext} from "../contexts/AuthContext.tsx";
import {loginAuth} from "../api/authApi.ts";
import type {LoginRequest} from "../types/user/LoginRequest.ts";
import type { User } from "../types/user/User.ts";

export function AuthProvider({ children }: { children: ReactNode }) {
    const [accessToken, setAccessToken] = useState<string | null>(
        () => localStorage.getItem("accessToken")
    );

    const [refreshToken, setRefreshToken] = useState<string | null>(
        () => localStorage.getItem("refreshToken")
    );


    const [userInfo, setUserInfo] = useState<User | null>(() => {
        const user = localStorage.getItem("userInfo");
        return user ? JSON.parse(user) : null;
    });

    const isAuthenticated = !!accessToken;

    function hasRole(role: string): boolean {
        return userInfo?.roles?.includes(role) ?? false;
    }

    async function login(data: LoginRequest)
    {
        try {
            const response = await loginAuth(data);

            const accessToken = response.data.accessToken;

            const refreshToken = response.data.refreshToken;

            setAccessToken(accessToken);

            setRefreshToken(refreshToken)

            setUserInfo(userInfo);

            localStorage.setItem(
                "accessToken",
                accessToken
            );

            localStorage.setItem(
                "refreshToken",
                refreshToken
            );

            localStorage.setItem("userInfo", JSON.stringify(response.userInfo.data));

            return true;

        } catch (error) {

            console.error(error);

            return false;
        }
    }

    async function logout()
    {
        setAccessToken(null);
        setRefreshToken(null);
        setUserInfo(null);

        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("userInfo");
    }

    return (
        <AuthContext.Provider value={{login, logout, accessToken, userInfo, isAuthenticated, refreshToken, hasRole}}>
            {children}
        </AuthContext.Provider>
    )
}