import React, { createContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = useCallback(async (email, password) => {
        const data = await authService.login({ email, password });
        if (data) {
            localStorage.setItem('user', JSON.stringify(data));
            setUser(data);
        }
        return data;
    }, []);

    const register = useCallback(async (name, email, password) => {
        const data = await authService.register({ name, email, password });
        if (data) {
            localStorage.setItem('user', JSON.stringify(data));
            setUser(data);
        }
        return data;
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem('user');
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
