/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState } from 'react';
import type { AuthContextProps, IAuthContextProps } from '../interfaces';
import { authUtils } from '../utils/auth';

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth deve ser usado dentro de um AuthProvider');
    }
    return context;
};

export const AuthProvider: React.FC<IAuthContextProps> = ({ children }) => {
    
    const [isAuthenticated, setAuthenticated] = useState<boolean>(authUtils.isAuthenticated());
    const [userId, setUserId] = useState<string | null>(authUtils.getUserId());

    return (
        <AuthContext.Provider value={{ isAuthenticated, setAuthenticated, userId, setUserId }}>
            {children}
        </AuthContext.Provider>
    );
};
