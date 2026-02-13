export { ReduxProvider } from "./ReduxProvider";

export * from "./store";
export * from "./hooks";

export {
  addToCart,
  removeFromCart,
  clearCart,
} from "./slices/cartSlice";

export { setUser, logout } from "./slices/userSlice";

export type { CartItem } from "./slices/cartSlice";
export type { UserProfile } from "./slices/userSlice";
