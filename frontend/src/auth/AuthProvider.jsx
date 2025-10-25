import React, { createContext, useState, useEffect } from 'react';
import api from '../api';


export const AuthContext = createContext();


export function AuthProvider({ children }){
const [user, setUser] = useState(() => {
const raw = localStorage.getItem('user');
return raw ? JSON.parse(raw) : null;
});


useEffect(() => { if(user?.token) api.defaults.headers.common['Authorization'] = `Bearer ${user.token}` }, [user]);


const login = async (email, password) => {
const res = await api.post('/auth/login', { email, password });
const payload = { token: res.data.accessToken, user: res.data.user };
localStorage.setItem('user', JSON.stringify(payload));
setUser(payload);
};
const logout = ()=>{ localStorage.removeItem('user'); setUser(null); delete api.defaults.headers.common['Authorization']; }


return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}