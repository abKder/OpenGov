import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // { name, role, email }

    const login = (userData) => {
        const enrichedUser = {
            ...userData,
            location: userData.location || "Dhaka, Bangladesh",
            profilePic: userData.profilePic || null
        };
        setUser(enrichedUser);
        localStorage.setItem('user', JSON.stringify(enrichedUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    // Check local storage on load (simplified effect)
    React.useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
