import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CartItem {
    _id: string;
    product: {
        _id: string;
        name: string;
        images: string[];
        price: number;
        currency: 'INR' | 'USD';
    };
    vendor: {
        _id: string;
        shopName: string;
    };
    quantity: number;
    size?: string;
    price: number;
    currency: 'INR' | 'USD';
}

interface CartState {
    items: CartItem[];
    totalItems: number;
    subtotalINR: number;
    subtotalUSD: number;
    loading: boolean;
}

const initialState: CartState = {
    items: [],
    totalItems: 0,
    subtotalINR: 0,
    subtotalUSD: 0,
    loading: false,
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        setCart: (state, action: PayloadAction<CartState>) => {
            state.items = action.payload.items;
            state.totalItems = action.payload.totalItems;
            state.subtotalINR = action.payload.subtotalINR;
            state.subtotalUSD = action.payload.subtotalUSD;
            state.loading = false;
        },
        addToCartLocal: (state, action: PayloadAction<CartItem>) => {
            state.items.push(action.payload);
            state.totalItems += action.payload.quantity;
        },
        removeFromCartLocal: (state, action: PayloadAction<string>) => {
            const item = state.items.find((i) => i._id === action.payload);
            if (item) {
                state.totalItems -= item.quantity;
                state.items = state.items.filter((i) => i._id !== action.payload);
            }
        },
        updateQuantityLocal: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
            const item = state.items.find((i) => i._id === action.payload.id);
            if (item) {
                state.totalItems = state.totalItems - item.quantity + action.payload.quantity;
                item.quantity = action.payload.quantity;
            }
        },
        clearCart: (state) => {
            state.items = [];
            state.totalItems = 0;
            state.subtotalINR = 0;
            state.subtotalUSD = 0;
        },
        setCartLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
    },
});

export const {
    setCart,
    addToCartLocal,
    removeFromCartLocal,
    updateQuantityLocal,
    clearCart,
    setCartLoading,
} = cartSlice.actions;

export default cartSlice.reducer;
