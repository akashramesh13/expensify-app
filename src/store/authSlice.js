import { createSlice } from "@reduxjs/toolkit";

const initialState = {};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      if (typeof action.payload === "string") {
        state.uid = action.payload;
        return;
      }
      const { uid, displayName = null, email = null, photoURL = null } =
        action.payload || {};
      state.uid = uid;
      state.displayName = displayName;
      state.email = email;
      state.photoURL = photoURL;
    },
    logout: () => {
      return {};
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
