import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type UserProfile = { id: string; name: string; email: string } | null;

const userSlice = createSlice({
  name: "user",
  initialState: { profile: null as UserProfile },
  reducers: {
    setUser(state, action: PayloadAction<NonNullable<UserProfile>>) {
      state.profile = action.payload;
    },
    logout(state) {
      state.profile = null;
    },
  },
});

export const { setUser, logout } = userSlice.actions;
export default userSlice.reducer; // ✅ THIS fixes "no default export"
