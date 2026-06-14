import { createSlice } from '@reduxjs/toolkit'

const initialState = { user: null, token: localStorage.getItem('token'), isAuthenticated: false, loading: false }

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, token } = action.payload
      state.user = user
      state.token = token
      state.isAuthenticated = true
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
    },
    logout: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },
    setLoading: (state, action) => { state.loading = action.payload },
  },
})

export const { setCredentials, logout, setLoading } = authSlice.actions
export default authSlice.reducer