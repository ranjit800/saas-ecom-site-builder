import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    discountedPrice?: number;
    currency: 'INR' | 'USD';
    images: string[];
    category: string;
    vendor: {
        _id: string;
        shopName: string;
    };
    stock: number;
    rating: number;
    numRatings: number;
}

interface ProductState {
    products: Product[];
    currentProduct: Product | null;
    loading: boolean;
    filters: {
        category?: string;
        minPrice?: number;
        maxPrice?: number;
        vendor?: string;
    };
    sort: string;
    page: number;
    totalPages: number;
}

const initialState: ProductState = {
    products: [],
    currentProduct: null,
    loading: false,
    filters: {},
    sort: 'newest',
    page: 1,
    totalPages: 1,
};

const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        setProducts: (state, action: PayloadAction<{ products: Product[]; totalPages: number }>) => {
            state.products = action.payload.products;
            state.totalPages = action.payload.totalPages;
            state.loading = false;
        },
        setCurrentProduct: (state, action: PayloadAction<Product | null>) => {
            state.currentProduct = action.payload;
        },
        setFilters: (state, action: PayloadAction<ProductState['filters']>) => {
            state.filters = action.payload;
            state.page = 1; // Reset to first page when filters change
        },
        setSort: (state, action: PayloadAction<string>) => {
            state.sort = action.payload;
        },
        setPage: (state, action: PayloadAction<number>) => {
            state.page = action.payload;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
    },
});

export const {
    setProducts,
    setCurrentProduct,
    setFilters,
    setSort,
    setPage,
    setLoading,
} = productSlice.actions;

export default productSlice.reducer;
