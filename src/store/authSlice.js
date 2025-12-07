import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const mockUsers = [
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
  }
];

const initialState = {
  user: null,
  users: mockUsers,
  isAuthenticated: false,
  loading: false,
  error: null,
}

// Async thunk for login
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }, { rejectWithValue, getState }) => {
    // Basic validation
    if (!email || !password) {
      return rejectWithValue('Please fill in all fields');
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Get users from current state
      const { auth } = getState();
      const user = auth.users.find(u => u.email === email && u.MotDePasse === password);

      if (user) {
        // Return user data without password
        const { MotDePasse, ...userData } = user;
        return userData;
      } else {
        return rejectWithValue('Invalid email or password');
      }
    } catch {
      return rejectWithValue('Login failed. Please try again.');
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
      state.loading = false
      state.error = null
      localStorage.removeItem('user')
    },
    clearError: (state) => {
      state.error = null
    },
    initializeAuth: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = !!action.payload
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload }
      // Update local storage to persist changes
      localStorage.setItem('user', JSON.stringify(state.user))
    },
    addUser: (state, action) => {
      state.users.push({ ...action.payload, id: Date.now().toString() })
    },
    editUser: (state, action) => {
      const index = state.users.findIndex(user => user.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = { ...state.users[index], ...action.payload };
      }
    },
    deleteUser: (state, action) => {
      state.users = state.users.filter(user => user.id !== action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.isAuthenticated = true
        state.user = action.payload
        localStorage.setItem('user', JSON.stringify(action.payload))
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.isAuthenticated = false
        state.user = null
      })
  },
})

export const { logout, clearError, initializeAuth, addUser, updateUser, editUser, deleteUser } = authSlice.actions
export default authSlice.reducer
