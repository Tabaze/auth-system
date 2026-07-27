import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { sign, decode, verify } from '../utils/jwt'

// Helper to load valid initial state from localStorage JWT token
const loadInitialAuth = () => {
  try {
    const token = localStorage.getItem('token');
    if (token && verify(token)) {
      const decoded = decode(token);
      if (decoded) {
        return {
          user: decoded,
          isAuthenticated: true,
          token
        };
      }
    }
  } catch (err) {
    console.error('Failed to load initial auth token:', err);
  }
  return {
    user: null,
    isAuthenticated: false,
    token: null
  };
};

const initialAuth = loadInitialAuth();

const defaultUsers = [
  {
    id: "8",
    nom: "Funk",
    prenom: "Rose",
    email: "Wade34@yahoo.com",
    age: "4",
    admin: false,
    pseudo: "Kaci_Reilly73",
    couleur: "maroon",
    Devise: "kr",
    Pays: "Spain",
    avatar: "https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/831.jpg",
    photo: "https://loremflickr.com/640/480/people",
    MotDePasse: "e2EpziAy5RIpJgP"
  },
  {
    id: "1",
    nom: "Admin",
    prenom: "System",
    email: "admin@system.com",
    age: "30",
    admin: true,
    pseudo: "admin",
    couleur: "blue",
    Devise: "USD",
    Pays: "USA",
    avatar: "https://ui-avatars.com/api/?name=System+Admin",
    photo: "https://loremflickr.com/640/480/people",
    MotDePasse: "admin123"
  }
];

// Helper to get users safely
const loadUsers = () => {
  try {
    const localUsers = localStorage.getItem('users');
    if (localUsers) {
      return JSON.parse(localUsers);
    }
  } catch (err) {
    console.error('Failed to parse users list:', err);
  }
  localStorage.setItem('users', JSON.stringify(defaultUsers));
  return defaultUsers;
};

const initialState = {
  user: initialAuth.user,
  users: loadUsers(),
  isAuthenticated: initialAuth.isAuthenticated,
  token: initialAuth.token,
  loading: false,
  error: null,
}

// Async thunk for login
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password, rememberMe }, { rejectWithValue, getState }) => {
    if (!email || !password) {
      return rejectWithValue('Please fill in all fields');
    }

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      const { auth } = getState();
      const user = auth.users.find(u => u.email === email && u.MotDePasse === password);

      if (user) {
        // Return user data without password
        const { MotDePasse, ...userData } = user;
        const token = sign(userData, rememberMe);
        return { user: userData, token };
      } else {
        return rejectWithValue('Invalid email or password');
      }
    } catch {
      return rejectWithValue('Login failed. Please try again.');
    }
  }
);

// Async thunk for registration
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (formData, { rejectWithValue, getState, dispatch }) => {
    const { email, password, confirmPassword, prenom, nom, pseudo } = formData;

    if (!email || !password || !prenom || !nom || !pseudo) {
      return rejectWithValue('Please fill in all fields');
    }
    if (password !== confirmPassword) {
      return rejectWithValue('Passwords do not match');
    }
    if (password.length < 6) {
      return rejectWithValue('Password must be at least 6 characters');
    }

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      const { auth } = getState();
      const emailExists = auth.users.some(u => u.email.toLowerCase() === email.toLowerCase());
      if (emailExists) {
        return rejectWithValue('Email is already registered');
      }

      const usernameExists = auth.users.some(u => u.pseudo.toLowerCase() === pseudo.toLowerCase());
      if (usernameExists) {
        return rejectWithValue('Username/Pseudo is already taken');
      }

      const newUser = {
        id: Date.now().toString(),
        nom,
        prenom,
        email,
        pseudo,
        age: "25",
        admin: false,
        couleur: "indigo",
        Devise: "USD",
        Pays: "Unknown",
        avatar: `https://ui-avatars.com/api/?name=${prenom}+${nom}`,
        photo: "https://loremflickr.com/640/480/people",
        MotDePasse: password
      };

      // Add user locally
      dispatch(addUser(newUser));

      // Sign token for automatic log in
      const { MotDePasse, ...userData } = newUser;
      const token = sign(userData, false);

      return { user: userData, token };
    } catch {
      return rejectWithValue('Registration failed. Please try again.');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      state.token = null
      state.loading = false
      state.error = null
      localStorage.removeItem('token')
    },
    clearError: (state) => {
      state.error = null
    },
    initializeAuth: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = !!action.payload
    },
    updateUser: (state, action) => {
      // Create new user state object
      const updatedUser = { ...state.user, ...action.payload };
      state.user = updatedUser;

      // Update in our users collection
      const index = state.users.findIndex(u => u.id === updatedUser.id);
      if (index !== -1) {
        // Carry over non-editable fields or password updates properly
        const originalUser = state.users[index];
        state.users[index] = {
          ...originalUser,
          ...action.payload
        };
        localStorage.setItem('users', JSON.stringify(state.users));
      }

      // Re-sign token with updated info and store in localStorage to persist session
      const token = sign(updatedUser, true);
      state.token = token;
      localStorage.setItem('token', token);
    },
    addUser: (state, action) => {
      state.users.push(action.payload)
      localStorage.setItem('users', JSON.stringify(state.users))
    },
    editUser: (state, action) => {
      const index = state.users.findIndex(user => user.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = { ...state.users[index], ...action.payload };
        localStorage.setItem('users', JSON.stringify(state.users));

        // If editing current logged-in user, synchronize current state & token
        if (state.user && state.user.id === action.payload.id) {
          const { MotDePasse, ...userData } = state.users[index];
          state.user = userData;
          const token = sign(userData, true);
          state.token = token;
          localStorage.setItem('token', token);
        }
      }
    },
    deleteUser: (state, action) => {
      state.users = state.users.filter(user => user.id !== action.payload);
      localStorage.setItem('users', JSON.stringify(state.users));
    }
  },
  extraReducers: (builder) => {
    builder
      // Login flow
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.isAuthenticated = true
        state.user = action.payload.user
        state.token = action.payload.token
        localStorage.setItem('token', action.payload.token)
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.isAuthenticated = false
        state.user = null
        state.token = null
      })
      // Registration flow
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false
        state.isAuthenticated = true
        state.user = action.payload.user
        state.token = action.payload.token
        localStorage.setItem('token', action.payload.token)
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.isAuthenticated = false
        state.user = null
        state.token = null
      })
  },
})

export const { logout, clearError, initializeAuth, addUser, updateUser, editUser, deleteUser } = authSlice.actions
export default authSlice.reducer
