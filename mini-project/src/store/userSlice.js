// src/store/userSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    nom: "",
    age: "",
    admin: false,
    MotDePasse: "",
    pseudo: "",
    prenom: "",
    couleur: "",
    Devise: "",
    Pays: "",
    avatar: "",
    email: "",
    photo: "",
    id: "",
    isAuthenticated: false,
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        loginSuccess(state, action) {
            Object.assign(state, action.payload);
            state.isAuthenticated = true;
        },
        logout(state) {
            Object.keys(state).forEach(key => {
                if (key !== 'isAuthenticated') state[key] = '';
            });
            state.isAuthenticated = false;
        },
        updateColor(state, action) {
            state.couleur = action.payload;
        },
        updateUser(state, action) {
            Object.assign(state, action.payload);
        },
    },
});

export const { loginSuccess, logout, updateColor, updateUser } = userSlice.actions;
export default userSlice.reducer;
